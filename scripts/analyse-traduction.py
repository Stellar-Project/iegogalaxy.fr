#!/usr/bin/env python3
"""Analyse de l'avancement de la traduction française d'Inazuma Eleven GO Galaxy.

Ne compte que le **vrai texte traduisible** : on écarte les chemins de fichiers,
les identifiants techniques et le bruit binaire, pour ne garder que les phrases.
"""

import os
import re
import sys
import json
from collections import defaultdict

ROOTS = sys.argv[1:] or ["/tmp/opencode/work/arc_out/ie6_b.fa"]

# Japonais : kana, sinogrammes, ponctuation CJK
JA = re.compile(r'[\u3000-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]')
LATIN = re.compile(r'[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]')

# Mots français courants — signal fort de texte traduit
FR_WORDS = re.compile(
    r"\b(le|la|les|un|une|des|du|de|au|aux|et|est|sont|pour|dans|vous|votre|vos|avec|sur|pas"
    r"|ne|que|qui|ce|cette|ces|nous|notre|jeu|équipe|match|joueur|histoire|monde|objet|niveau"
    r"|mon|ton|son|mais|ou|donc|car|plus|très|bien|tout|tous|toute|fait|être|avoir|pouvoir"
    r"|nouveau|nouvelle|premier|dernière|mission|entraînement|objet|techniques?|esprits?)\b",
    re.I,
)
ACCENTED = re.compile(r'[àâäéèêëîïôöùûüçœÀÂÄÉÈÊËÎÏÔÖÙÛÜÇŒ]')

# Bruit technique à écarter. On exclut les chemins Windows (dossier\fichier) et les
# extensions de fichiers, mais PAS le « / » des furigana Level-5 du type
# [漢字/かんじ], ni les échappements littéraux « \n » des dialogues.
PATHY = re.compile(r'[A-Za-z0-9_]\\[A-Za-z0-9_]|/[A-Za-z_][A-Za-z0-9_]*/|\.(xc|xa|xi|bin|cfg|pck|xq|xb|txt|mmm|dat)\b', re.I)
IDENT = re.compile(r'^[A-Za-z0-9_]+$')          # snake_case / CamelCase sans espace
# Caractères qui trahissent du bruit binaire plutôt que du texte.
GARBAGE = re.compile(r'[`{}\[\]<>|^~]|\d[A-Za-z]|[A-Za-z]\d[A-Za-z]')

STRING_MIN = 2


def extract_strings(data: bytes):
    for part in data.split(b'\x00'):
        if len(part) < STRING_MIN:
            continue
        try:
            s = part.decode('utf-8')
        except UnicodeDecodeError:
            continue
        if not s.strip():
            continue
        if any(ord(c) < 32 and c not in '\r\n\t' for c in s):
            continue
        yield s


def looks_translatable(s: str) -> bool:
    """Vrai texte de jeu. Le japonais s'écrit sans espaces : on l'accepte dès
    qu'il contient des caractères japonais."""
    if PATHY.search(s):
        return False
    if IDENT.match(s.strip()):
        return False
    if JA.search(s):
        return len(JA.findall(s)) >= 2
    # texte latin : il faut des mots séparés par des espaces
    if ' ' not in s:
        return False
    words = [w for w in re.split(r'\s+', s.strip()) if w]
    return len(words) >= 2


def classify(s: str):
    """→ 'ja' (restant), 'fr' (traduit), None (non compté)."""
    if PATHY.search(s):
        return None

    has_ja = bool(JA.search(s))
    ja_chars = len(JA.findall(s))
    latin_chars = len(LATIN.findall(s))

    if has_ja:
        # du japonais présent : c'est du texte restant, même s'il n'y a pas
        # d'espaces. Le format Level-5 inclut des furigana [漢字/かんじ].
        return 'ja' if ja_chars >= max(2, latin_chars // 2) else 'fr'

    # Texte latin : on exige une vraie phrase, pas du bruit binaire.
    if IDENT.match(s.strip()):
        return None
    if ' ' not in s:
        return None
    if GARBAGE.search(s):
        return None
    if not (FR_WORDS.search(s) or ACCENTED.search(s)):
        return None
    words = [w for w in re.split(r'\s+', s.strip())
             if len(re.sub(r'[^A-Za-zÀ-ÖØ-öø-ÿ]', '', w)) >= 2]
    return 'fr' if len(words) >= 2 else None


def category_of(rel: str):
    if 'res/text/' in rel:
        return 'Menus & textes système'
    if 'txt/ev/' in rel:
        return 'Histoire — scénarios'
    if 'txt/' in rel:
        return 'Histoire — cinématiques'
    if 'menu/' in rel:
        return 'Interface'
    if 'res/' in rel:
        return 'Données de jeu'
    if 'map/' in rel:
        return 'Cartes & lieux'
    return 'Autres'


def main():
    per_file = []
    by_cat = defaultdict(lambda: {'fr': 0, 'ja': 0, 'files': 0})
    samples_ja, samples_fr = [], []

    for ROOT in ROOTS:
        for dirpath, _dirs, files in os.walk(ROOT):
            for fn in sorted(files):
                if not fn.endswith(('.bin', '.cfg', '.xq', '.txt', '.nat')):
                    continue
                full = os.path.join(dirpath, fn)
                try:
                    data = open(full, 'rb').read()
                except OSError:
                    continue

                fr = ja = 0
                for s in extract_strings(data):
                    c = classify(s)
                    if c == 'fr':
                        fr += 1
                        if len(samples_fr) < 300:
                            samples_fr.append((full.replace(ROOT + '/', ''), s))
                    elif c == 'ja':
                        ja += 1
                        if len(samples_ja) < 300:
                            samples_ja.append((full.replace(ROOT + '/', ''), s))

                if fr + ja == 0:
                    continue

                rel = full.replace(ROOT + '/', '')
                cat = category_of(rel)
                by_cat[cat]['fr'] += fr
                by_cat[cat]['ja'] += ja
                by_cat[cat]['files'] += 1
                per_file.append({'file': rel, 'cat': cat, 'fr': fr, 'ja': ja})

    per_file.sort(key=lambda x: -(x['fr'] + x['ja']))
    total_fr = sum(v['fr'] for v in by_cat.values())
    total_ja = sum(v['ja'] for v in by_cat.values())
    total = total_fr + total_ja

    print("=" * 78)
    print("AVANCEMENT DE LA TRADUCTION — Inazuma Eleven GO Galaxy (patch FR)")
    print("=" * 78)
    print(f"Fichiers contenant du texte traduisible : {len(per_file)}")
    print(f"Phrases traduites (français)            : {total_fr:,}".replace(',', ' '))
    print(f"Phrases restantes (japonais)            : {total_ja:,}".replace(',', ' '))
    if total:
        print(f"Progression globale                    : {100*total_fr/total:.1f} %")
    print()

    print(f"{'Catégorie':<26} {'Fichiers':>8} {'Français':>10} {'Japonais':>10} {'Avancement':>11}")
    print("-" * 78)
    for cat, v in sorted(by_cat.items(), key=lambda kv: -(kv[1]['fr'] + kv[1]['ja'])):
        tot = v['fr'] + v['ja']
        pct = 100 * v['fr'] / tot if tot else 0
        print(f"{cat:<26} {v['files']:>8} {v['fr']:>10,} {v['ja']:>10,} {pct:>10.1f}%".replace(',', ' '))

    print()
    print("— Les 30 fichiers les plus riches en texte —")
    for f in per_file[:30]:
        tot = f['fr'] + f['ja']
        pct = 100 * f['fr'] / tot if tot else 0
        print(f"  {f['file'][:56]:<56} fr={f['fr']:<6} ja={f['ja']:<6} {pct:5.1f}%")

    print()
    print("— Fichiers les moins avancés (au moins 20 phrases) —")
    unfinished = [f for f in per_file if (f['fr'] + f['ja']) >= 20 and f['ja'] > 0]
    unfinished.sort(key=lambda x: (x['fr'] / (x['fr'] + x['ja'])))
    for f in unfinished[:25]:
        tot = f['fr'] + f['ja']
        print(f"  {f['file'][:56]:<56} fr={f['fr']:<6} ja={f['ja']:<6} {100*f['fr']/tot:5.1f}%")

    out = {
        'total_fr': total_fr,
        'total_ja': total_ja,
        'progress': round(100 * total_fr / total, 2) if total else 0,
        'files_with_text': len(per_file),
        'by_category': {k: dict(v) for k, v in by_cat.items()},
        'files': per_file,
        'samples_japanese': samples_ja[:80],
        'samples_french': samples_fr[:80],
    }
    with open('/tmp/opencode/translation-stats.json', 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=2)
    print("\n→ JSON : /tmp/opencode/translation-stats.json")


if __name__ == '__main__':
    main()
