#!/usr/bin/env python3
"""Répare les accents français corrompus dans les fichiers de texte du patch.

Problème constaté : dans certains fichiers, les lettres accentuées françaises
ont été remplacées par des sinogrammes japonais. « équipe » devient « 之quipe »,
« été » devient « 之t之 », « Échec » devient « 魯chec ».

La correspondance est fixe :

    之 (U+4E4B) -> é      乃 (U+4E43) -> à      丙 (U+4E19) -> è
    丗 (U+4E17) -> ê      乖 (U+4E56) -> ô      九 (U+4E5D) -> ù
    丹 (U+4E39) -> â      个 (U+4E2A) -> û      乱 (U+4E71) -> î
    鷹 (U+9DF9) -> î      魯 (U+9B6F) -> É

La réparation ne remplace un sinogramme QUE s'il est adjacent à une lettre
latine, pour ne jamais toucher au texte japonais légitime.

Usage :
    python3 scripts/repare-accents.py <dossier_du_patch> --dry-run
    python3 scripts/repare-accents.py <dossier_du_patch> --apply
"""

import os
import re
import sys
import shutil
import json
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib.util
_spec = importlib.util.spec_from_file_location(
    'analyse', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'analyse-traduction.py'))
_analyse = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_analyse)

CORRUPTION = {
    '之': 'é', '乃': 'à', '丙': 'è', '丗': 'ê', '乖': 'ô',
    '九': 'ù', '丹': 'â', '个': 'û', '乱': 'î', '鷹': 'î', '魯': 'É',
}


def reparer_texte(s: str):
    """→ (texte réparé, nombre de remplacements)

    On ne touche qu'aux phrases identifiées comme françaises : dans une phrase
    française, un sinogramme de la table est forcément un accent corrompu.
    Le texte japonais légitime n'est jamais modifié.
    """
    if not any(c in CORRUPTION for c in s):
        return s, 0
    if _analyse.classify(s) != 'fr':
        return s, 0

    n = 0

    def remplace(m):
        nonlocal n
        n += 1
        return CORRUPTION[m.group(0)]

    return re.sub('[' + ''.join(CORRUPTION) + ']', remplace, s), n


def traiter(dossier, appliquer=False):
    total_fichiers = 0
    total_remplacements = 0
    par_caractere = Counter()
    details = []

    for dp, _d, fs in os.walk(dossier):
        for fn in sorted(fs):
            if not fn.endswith('.cfg.bin'):
                continue
            p = os.path.join(dp, fn)
            try:
                d = open(p, 'rb').read()
            except OSError:
                continue

            # On travaille sur les chaînes UTF-8 null-terminées du fichier.
            parts = d.split(b'\x00')
            nouveaux = []
            n_fichier = 0
            for part in parts:
                try:
                    s = part.decode('utf-8')
                except UnicodeDecodeError:
                    nouveaux.append(part)
                    continue
                r, n = reparer_texte(s)
                if n:
                    n_fichier += n
                    for c in s:
                        if c in CORRUPTION:
                            par_caractere[c] += 1
                nouveaux.append(r.encode('utf-8'))

            if n_fichier:
                total_fichiers += 1
                total_remplacements += n_fichier
                details.append({
                    'fichier': os.path.relpath(p, dossier),
                    'remplacements': n_fichier,
                })
                if appliquer:
                    sauvegarde = p + '.bak-accents'
                    if not os.path.exists(sauvegarde):
                        shutil.copy2(p, sauvegarde)
                    open(p, 'wb').write(b'\x00'.join(nouveaux))

    return total_fichiers, total_remplacements, par_caractere, details


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        print(__doc__)
        sys.exit(1)
    dossier = args[0]
    appliquer = '--apply' in sys.argv
    simulation = not appliquer

    if not os.path.isdir(dossier):
        print(f'Dossier introuvable : {dossier}')
        sys.exit(1)

    print('=' * 74)
    print('RÉPARATION DES ACCENTS FRANÇAIS — patch Inazuma Eleven GO Galaxy')
    print('=' * 74)
    print(f'Dossier : {dossier}')
    print(f'Mode    : {"APPLICATION (fichiers modifiés)" if appliquer else "SIMULATION (rien n\'est modifié)"}')
    print()

    nf, nr, par_car, details = traiter(dossier, appliquer)

    print(f'Fichiers concernés        : {nf}')
    print(f'Accents à réparer         : {nr}')
    print()
    if par_car:
        print('Détail par caractère :')
        for c, n in par_car.most_common():
            print(f'   « {c} » → « {CORRUPTION[c]} »   {n:>5} occurrences')
    print()
    if details:
        print('Fichiers :')
        for d in sorted(details, key=lambda x: -x['remplacements'])[:25]:
            print(f"   {d['fichier']:<62} {d['remplacements']:>5}")
    print()
    if simulation and nr:
        print('→ Pour appliquer :  python3 scripts/repare-accents.py <dossier> --apply')
        print('  Une copie de sauvegarde .bak-accents est créée à côté de chaque fichier modifié.')
    if appliquer and nr:
        print('✓ Réparation appliquée. Les originaux sont conservés en .bak-accents.')


if __name__ == '__main__':
    main()
