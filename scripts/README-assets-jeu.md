# Extraction des assets du jeu (pipeline)

`build-galaxy-art.sh` fabrique les visuels de `public/assets/galaxy/` à partir
d'images **extraites des archives du jeu** Inazuma Eleven GO Galaxy (Supernova /
Big Bang) avec Kuriimu2. Il faut ImageMagick 7 (`magick`) et `python3`.

Les images sources ne sont pas versionnées (trop lourdes, et elles appartiennent à
Level-5) : elles sont régénérées ainsi, à partir des archives décompressées.

```sh
# 1. .xa → conteneur → .xi (Kuriimu2 en ligne de commande)
cd /tmp/opencode/kuriimu/cmd
LD_LIBRARY_PATH=/tmp/opencode/lib/usr/lib DOTNET_ROLL_FORWARD=Major ./Kuriimu2 <<EOT
extensions
batch-extract /tmp/entree /tmp/sortie
EOT

# 2. .xi → PNG (un extract par index d'image)
open /chemin/vers/000.xi
list                 # → [0] 00, [1] 01 …
extract 0 /sortie/00.png
```

Origine de chaque famille d'assets :

| Dossier source (dans l'archive) | Contenu | Usage sur le site |
|---|---|---|
| `data/menu/*.xa` (333) | éléments d'interface : cadres, fonds, boutons, décors | `galaxy/ui/*`, `hex-*.webp`, `swords-sn-bb.webp` |
| `data/menu/t_route.xa` | fond de carte hexagonale | matière des bandeaux |
| `data/menu/galaxy_00u.xa` | ciel étoilé, voile spatial | papier peint, fonds sombres |
| `data/menu/story_06…10_d.xa` | planches du mode Histoire | les cinq planètes adverses |
| `data/menu/title_d_a.xa`, `title_d_b.xa` | épées de l'écran-titre des deux versions | bande « deux versions » |
| `data/img/emblem/` (880) | emblèmes d'équipes | repères de section, équipes adverses |
| `data/img/bustup/face/` | visages de personnages | (disponibles, non affichés pour l'instant) |
| `data/img/event/*.xa` | illustrations et vignettes de chapitres | fonds de bannières, sections immersives |
| `data/img/ep/*.xa` | fiches de chapitre traduites en français | noms de chapitres et d'équipes |
| `data/map/space_menu/*.xc` | ciels de planètes, planète morcelée | décors, état vide |
| `data/event/event_img/` | cartons de texte français du jeu | (authentiques, non utilisés tels quels) |

Rien n'est écrit dans `/home/rinzler/Downloads/Patch Galaxy` (patch de production) :
les extractions se font dans `/tmp/opencode/`.
