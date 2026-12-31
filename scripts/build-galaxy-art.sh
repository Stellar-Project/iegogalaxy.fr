#!/bin/bash
# Préparation des visuels « galaxie » dérivés des assets extraits du jeu.
# Sources : /tmp/opencode/galaxy/{pick,other,out,...} — voir README du commit.
set -euo pipefail
G=${GALAXY_SRC:-/tmp/opencode/galaxy}
P=$G/pick
PUB=/home/rinzler/Projects/iegogalaxy.fr/public/assets
OUT=$PUB/galaxy
TMP=$G/derived
rm -rf "$TMP"; mkdir -p "$OUT" "$TMP"
q() { echo "[magick] $*"; magick "$@"; }
WEBP=(-quality 88 -define webp:alpha-quality=100)
C0="#050a26"; C1="#0a1640"; C2="#13286b"

# ---------------------------------------------------------------- fonds d'espace
# Ciel étoilé du jeu (galaxy_00u.xa/001) suréchantillonné : papier peint de page.
q $P/src/starfield.png -alpha off -colorspace sRGB -filter Lanczos -resize 1536x1536 -blur 0x2.4 -modulate 118,140,100 +repage $TMP/star.png
q $TMP/star.png -quality 84 $OUT/starfield.webp
# Version claire : on ne garde que les étoiles (seuil sur la luminance) posées sur
# fond transparent — une poussière d'étoiles fine et régulière sur la page claire.
magick \( $P/src/starfield.png -alpha off -colorspace Gray -threshold 5% \) \( -clone 0 -fill "#5d76ad" -colorize 100 \) \( -clone 0 -evaluate multiply 0.62 \) -delete 0 -alpha off -compose CopyOpacity -composite -filter Lanczos -resize 440x440 -blur 0x0.35 -define webp:alpha-quality=80 -quality 82 $OUT/starfield-light.webp
# Voile bleu nuit (galaxy_00u.xa/000) : fond de pied de page et de bandes sombres.
q $P/src/space_dark.png -alpha off -filter Lanczos -resize 1024x1024 -blur 0x1.2 -modulate 130,150,100 -quality 84 $OUT/space-veil.webp

# ---------------------------------------------------------------- matière hexagonale (t_route.xa)
# Bande magenta « Supernova » et bande bleu nuit « Big Bang » du jeu.
q $P/src/hex_magenta.png -alpha off -modulate 86,82,100 -fill "$C0" -colorize 0.30 -quality 86 $OUT/hex-supernova.webp
q $P/src/hex_blue_dark.png -alpha off -modulate 112,125,100 -fill "$C0" -colorize 0.18 -quality 86 $OUT/hex-bigbang.webp

# ---------------------------------------------------------------- héros / en-têtes de pages
E=$G/ev_xa_png/other/xa_out_event
# Planète vue de l'espace (cut10020.xa, chapitre « Voyage dans l'espace ») : planète à gauche de l'image.
q $E/cut10020.xa/000/00.png -crop 400x256+0+0 +repage -filter Lanczos -resize 1200x -modulate 104,96,100 -quality 88 $OUT/planet-space.webp
# Planète Terre bleue des fiches de chapitres (img/ep) : carré centré sur la planète.
q $P/src/earth_space.png -crop 300x240+66+0 +repage -filter Lanczos -resize 900x -modulate 110,112,100 -quality 88 $OUT/earth-space.webp
# Vignette carrée de la planète bleue, même gabarit que les planètes du mode Histoire.
magick $P/src/earth_space.png -crop 240x240+96+0 +repage -alpha off -filter Lanczos -resize 208x272^ -gravity Center -extent 208x272 -sharpen 0x0.8 -quality 90 $OUT/planet-earth.webp
# Décors de fin de chapitre (event/next_ep_*) : image 280x140 centrée dans un cadre, on ne garde que l'image.
crop_stage() { q "$1" -crop 280x140+76+4 +repage -filter Lanczos -resize 1120x -modulate "$3" -sharpen 0x1.2 -quality 88 "$2"; }
crop_stage $E/next_ep_1020.xa/000/00.png $OUT/crystal-stage.webp 96,100,100   # dernier chapitre : autel de cristaux violets
crop_stage $E/next_ep_0920.xa/000/00.png $OUT/space-city.webp 100,100,100     # cité spatiale nocturne
crop_stage $E/next_ep_0830.xa/000/00.png $OUT/lunar-stage.webp 98,98,100      # stade souterrain obscur
crop_stage $E/next_ep_0410.xa/000/00.png $OUT/stage-grass.webp 100,100,100     # stade vu de haut, joueurs en cercle

# ---------------------------------------------------------------- décors de ciel des planètes (map/space_menu/*.xc)
q $P/src/sky_earth.png -alpha off -filter Lanczos -resize 1280x -quality 86 $OUT/sky-earth.webp
q $P/src/sky_faram.png -crop 512x256+0+256 +repage -alpha off -filter Lanczos -resize 1280x -modulate 92,92,100 -quality 86 $OUT/sky-faram.webp
# Planète morcelée de la Galaxie perdue (map/space_menu/space_07_lost.xc) : détourée.
q $P/src/lost_planet.png -alpha set -fuzz 1% -trim +repage -filter Lanczos -resize 640x640 -background none -gravity center -extent 640x640 "${WEBP[@]}" $OUT/lost-planet.webp

# ---------------------------------------------------------------- vignettes de chapitres (event/next_ep_*, 432x240)
# On retire le cadre d'origine pour ne garder que l'image.
crop_ep() { q "$1" -crop 408x216+12+12 +repage -filter Lanczos -resize 816x -modulate 104,100,100 -sharpen 0x1.1 -quality 86 "$2"; }
crop_ep $P/src/ep07_720.png $OUT/ep-galaxy-shot.webp        # tir de Galaxie en match
crop_ep $P/src/ep08_810.png $OUT/ep-duel-shot.webp          # duel de tirs (personnages)
crop_ep $P/src/ep07_640.png $OUT/ep-stadium-shot.webp       # match vu de la touche
crop_ep $P/src/ep07_620.png $OUT/ep-cutin-shot.webp         # incrustations de personnages

# ---------------------------------------------------------------- planètes des équipes (menu/story_*_d.xa)
# Vignette carrée 58x58 posée dans la planche de menu : planète sur fond étoilé.
crop_planet() { q "$1" -crop 52x68+$3+$4 +repage -alpha off -filter Lanczos -resize 208x272 -sharpen 0x0.8 -quality 90 "$OUT/$2.webp"; }
crop_planet $G/menu_png/story_06_d.xa/000/00.png planet-silicia 113 0     # planète de sable (rouge orangé)
crop_planet $G/menu_png/story_07_d.xa/000/00.png planet-naiadi 57 0       # planète de l'eau (anneau turquoise)
crop_planet $G/menu_png/story_08_d.xa/000/00.png planet-magmavia 57 0     # planète ardente (rouge sombre)
crop_planet $G/menu_png/story_09_d.xa/000/00.png planet-fertilia 57 0     # planète verte
crop_planet $G/menu_png/story_10_d.xa/000/00.png planet-falam 57 0        # planète à anneau violet (Falàm)

# ---------------------------------------------------------------- vignettes de menu pour les actualités / captures
# Captures « next_ep » : on retire le cadre d'origine pour ne garder que l'image.
echo done-1

# Épées de l'écran-titre des deux versions (menu/title_d_a.xa bleue, title_d_b.xa violette) :
# visuel « Supernova / Big Bang » : moitié gauche Big Bang (bleu), moitié droite Supernova (violet),
# miroir et fondu au centre.
magick $P/src/title_sword_blue.png -crop 318x256+0+0 +repage -filter Lanczos -resize 720x580 -modulate 108,104,100 $TMP/sb.png
magick $P/src/title_sword_purple.png -crop 318x256+0+0 +repage -flop -filter Lanczos -resize 720x580 -modulate 108,104,100 $TMP/sp.png
magick $TMP/sb.png $TMP/sp.png +append $TMP/sw0.png
magick -size 1440x580 xc:black -fill white -draw "rectangle 0,0 600,579" -blur 0x70 -clamp -level 25%,75% $TMP/swml.png
magick $TMP/swml.png -flop $TMP/swmr.png
magick $TMP/sw0.png \( $TMP/swml.png $TMP/swmr.png -compose Multiply -composite -negate \) -alpha off -compose CopyOpacity -composite $TMP/sw-f.png
magick -size 1440x580 xc:"$C0" $TMP/sw-f.png -compose Over -composite $TMP/sw1.png
magick -size 1440x580 gradient:"rgba(5,10,38,0.25)"-"rgba(5,10,38,0)" $TMP/swvt.png
magick -size 1440x580 gradient:"rgba(5,10,38,0)"-"rgba(5,10,38,0.7)" $TMP/swvb.png
magick $TMP/sw1.png $TMP/swvt.png -compose Over -composite $TMP/swvb.png -compose Over -composite -quality 88 $OUT/swords-sn-bb.webp
# Matière hexagonale magenta et bleue en version « bandeau » (plus lumineuse pour les bannières).
q $P/src/hex_magenta.png -alpha off -modulate 104,86,100 -fill "$C0" -colorize 0.16 -quality 86 $OUT/hex-supernova-band.webp
q $P/src/hex_blue_dark.png -alpha off -modulate 128,120,100 -fill "$C0" -colorize 0.06 -quality 86 $OUT/hex-bigbang-band.webp

# ---------------------------------------------------------------- emblèmes d'équipes (img/emblem/emb*.xi, 64x64)
EMB=$OUT/emblems; mkdir -p $EMB
emb() { magick $G/other/out_emblem/emb$1/00.png -filter Lanczos -resize 192x192 -unsharp 0x1.1 -define webp:alpha-quality=100 -quality 92 $EMB/$2.webp; }
emb 0306 loups-ouzbekistan   # chapitre 5 — Les Visiteurs
emb 0307 silicia            # chapitre 6 — Le Onze de Silicia, la Planète de sable
emb 0308 naiadi             # chapitre 7 — Le Onze de Naiadi, Les Guerriers de l'eau
emb 0309 magmavia           # chapitre 8 — Le Onze de Magmavia, La Planète ardente
emb 0310 fertilia           # chapitre 9 — Le Onze de Fertilia, La Planète verte
emb 0311 falam-medius       # chapitre 10 — Falam Medius
emb 0313 teal-star
emb 0314 gold-phoenix
emb 0315 white-lion
emb 0501 gold-wing
emb 0502 purple-wings
emb 0503 fleur-de-lis
emb 0504 dark-dragon
emb 0513 sword-wings
emb 0514 teal-star-wings
emb 0519 zigzag

# ---------------------------------------------------------------- visages de personnages (img/bustup/face/cp*a.xi, 64x64)
FACE=$OUT/faces; mkdir -p $FACE
face() { magick $G/other/out_face/$1/00.png -filter Lanczos -resize 144x144 -unsharp 0x0.8 -define webp:alpha-quality=100 -quality 92 $FACE/$2.webp; }
face cp0008a tenma        # chevron + t-shirt jaune — héros du jeu
face cp0010a tsurugi      # cheveux bleu nuit relevés
face cp0016a kusaka       # cheveux bleu clair
face cp0003a minaho       # cheveux roses
face cp0005a manabe       # bandeau bleu
face cp0006a matatagi     # lunettes d'aviateur
face cp0007a tetsukado    # lunettes rondes, cheveux roux
face cp0001a shindou      # cheveux bruns
face cp0009a kuroi        # cheveux gris
face cp0026a ibuki        # dogue masqué (Gouenji n°10 du Onze terrestre)

# ---------------------------------------------------------------- pièces d'interface du jeu (data/menu/*.xa)
UI=$OUT/ui; mkdir -p $UI
# Cadre de panneau bleu (galaxy_01u.xa/000) : « morceaux de rectangle de menu ».
magick $G/menu_png/galaxy_01u.xa/000/00.png -define webp:alpha-quality=100 -quality 95 $UI/panel-frame.webp
# Même cadre, agrandi pour servir de bordure (image-source d'un cadre CSS 9-tranches).
magick $G/menu_png/galaxy_01u.xa/000/00.png -filter Lanczos -resize 512x512 -define webp:alpha-quality=100 -quality 95 $UI/panel-frame@2x.webp
# Barre supérieure cyan du cadre (coins et filets) : bandeau de titre de section.
magick $G/menu_png/galaxy_01u.xa/000/00.png -crop 256x22+0+0 +repage -define webp:alpha-quality=100 -quality 95 $UI/frame-top.webp
# Carreau bleu dégradé (story_11_d.xa) : plaque de bouton / vignette.
magick $G/menu_png/story_11_d.xa/000/00.png -crop 76x100+2+0 +repage -alpha set -fuzz 1% -trim +repage -filter Lanczos -resize 280x384 -define webp:alpha-quality=100 -quality 92 $UI/tile-blue.webp
# Bande de menu bleue « Téléchargement » en français (menu/extra_u.xa) : barre de titre de panneau.
magick $G/menu_png/extra_u.xa/000/00.png -alpha extract -threshold 20% +channel -define connected-components:verbose=true -connected-components 8 null: > /dev/null 2>&1 || true
# Balle de chargement bleue (loading.xa/001) : indicateur d'avancement.
magick $P/src/loading_balls.png -crop 44x44+100+2 +repage -filter Lanczos -resize 132x132 -unsharp 0x0.8 -define webp:alpha-quality=100 -quality 92 $UI/loading-ball.webp
# Logo du jeu en japonais tel qu'affiché sur l'écran de sauvegarde (menu/title_save_main.xa).
magick $G/ev_xa_png/other/xa_out_event/next_ep_1040s.xa/000/00.png -alpha set -fuzz 1% -trim +repage -filter Lanczos -resize 420x -define webp:alpha-quality=100 -quality 92 $UI/logo-supernova-ingame.webp
magick $G/ev_xa_png/other/xa_out_event/next_ep_1040b.xa/000/00.png -alpha set -fuzz 1% -trim +repage -filter Lanczos -resize 420x -define webp:alpha-quality=100 -quality 92 $UI/logo-bigbang-ingame.webp
# Bandeau « Téléchargement » (français) de menu/extra_u.xa : utilisé comme barre de titre.
magick $G/menu_png/extra_u.xa/000/00.png -alpha extract -threshold 25% +channel -define connected-components:verbose=true -connected-components 8 null: 2>&1 | head -3
# Étincelle d'étoile de la Galaxie perdue (map/space_menu/space_07_lost.xc/001).
magick $P/src/lost_sparkle.png -alpha set -fuzz 1% -trim +repage -filter Lanczos -resize 96x96 -define webp:alpha-quality=100 -quality 95 $UI/sparkle.webp

# ---------------------------------------------------------------- vignette d'Esprit — usage unique
# Esprit n°18 (aigle blanc à crête dorée) : seule illustration d'Esprit du site,
# réservée à l'encadré « Totems / Esprits » de la fiche du projet.
magick $PUB/spirits/spirit-18.webp -alpha set -fuzz 1% -trim +repage -filter Lanczos -resize 420x420 -background none -gravity center -extent 420x420 -define webp:alpha-quality=100 -quality 92 $OUT/spirit-totem.webp

# ---------------------------------------------------------------- visuels composés du héros
# Le héros : à gauche le ciel étoilé du jeu sous un voile bleu nuit (texte lisible),
# à droite la planète vue de l'espace du jeu (cut10020.xa) qui se lève dans le cadre.
# Les masques de fondu sont calculés sur une seule ligne puis étirés en hauteur.
# Applique un masque en niveaux de gris comme couche alpha d'une image.
apply_mask() { magick "$1" \( "$2" -alpha off \) -compose CopyOpacity -composite "$3"; }
hline_mask() { # $1=largeur $2=hauteur $3=opaque-jusqu'à(px) $4=transition floue (px) $5=sortie
  magick -size ${1}x1 xc:black -fill white -draw "rectangle 0,0 ${3},0" -blur 0x${4} -clamp -level 25%,75% -resize ${1}x${2}! "$5"
}
HERO_W=1680; HERO_H=640
magick $P/src/starfield.png -alpha off -colorspace sRGB -filter Lanczos -resize 2200x2200 -blur 0x2.2 -modulate 120,150,100 -gravity NorthWest -extent ${HERO_W}x${HERO_H} $TMP/hero-sky.png
magick $OUT/planet-space.webp -crop 900x512+290+0 +repage -resize 1300x -modulate 104,104,100 $TMP/hero-planet.png
PW=$(identify -format %w $TMP/hero-planet.png); PHh=$(identify -format %h $TMP/hero-planet.png)
hline_mask $PW $PHh $((PW*62/100)) 260 $TMP/planet-mask.png
apply_mask $TMP/hero-planet.png $TMP/planet-mask.png $TMP/hero-planet-f.png
magick $TMP/hero-sky.png -gravity SouthEast -geometry +0+40 $TMP/hero-planet-f.png -compose Over -composite $TMP/hero-1.png
hline_mask ${HERO_W} ${HERO_H} 700 220 $TMP/fade-left-m.png
magick -size ${HERO_W}x${HERO_H} xc:"$C0" $TMP/fade-left-m.png -alpha off -compose CopyOpacity -composite $TMP/fade-left.png
magick -size ${HERO_W}x${HERO_H} gradient:"rgba(3,6,22,0.35)"-"rgba(3,6,22,0)" $TMP/fade-top.png
magick -size ${HERO_W}x${HERO_H} gradient:"rgba(3,6,22,0)"-"rgba(3,6,22,0.3)" $TMP/fade-bottom.png
magick $TMP/hero-1.png $TMP/fade-left.png -compose Over -composite $TMP/hero-2.png
magick $TMP/hero-2.png $TMP/fade-top.png -compose Over -composite $TMP/hero-3.png
magick $TMP/hero-3.png $TMP/fade-bottom.png -compose Over -composite -quality 88 $OUT/hero-galaxy.webp

# Héros étroit (mobile) : planète en haut, ciel étoilé dessous, fondu vers le bleu nuit en bas.
MW=860; MH=980
magick $P/src/starfield.png -alpha off -colorspace sRGB -filter Lanczos -resize 1500x1500 -blur 0x2.2 -modulate 120,150,100 -gravity NorthWest -extent ${MW}x${MH} $TMP/hm-sky.png
magick $OUT/planet-space.webp -resize 1060x -modulate 104,104,100 $TMP/hm-planet.png
PMH=$(identify -format %h $TMP/hm-planet.png)
magick $TMP/hm-planet.png -gravity Center -background "$C0" -extent ${MW}x${PMH} $TMP/hm-planet-c.png
# Masque : ovale centré sur le globe, bords fondus.
magick -size ${MW}x${PMH} xc:black -fill white -draw "ellipse $((MW/2)),$((PMH*72/100)) $((MW*60/100)),$((PMH*62/100)) 0,360" -blur 0x70 -clamp -level 25%,75% $TMP/hm-mask.png
apply_mask $TMP/hm-planet-c.png $TMP/hm-mask.png $TMP/hm-planet-f.png
magick $TMP/hm-sky.png -gravity North -geometry +0-40 $TMP/hm-planet-f.png -compose Over -composite $TMP/hm-1.png
magick -size ${MW}x${MH} gradient:"rgba(5,10,38,0)"-"rgba(5,10,38,0.98)" -channel A -gamma 2.2 +channel $TMP/hm-fade.png
magick $TMP/hm-1.png $TMP/hm-fade.png -compose Over -composite -quality 88 $OUT/hero-galaxy-mobile.webp

# En-tête des pages intérieures : ciel étoilé + Terre bleue du jeu à droite, fondue dans le ciel.
PHW=1680; PHH=320
magick $P/src/starfield.png -alpha off -colorspace sRGB -filter Lanczos -resize 2400x2400 -blur 0x2.2 -modulate 116,140,100 -gravity Center -extent ${PHW}x${PHH} $TMP/ph-sky.png
magick $OUT/earth-space.webp -resize 760x -modulate 104,104,100 $TMP/ph-earth.png
EW=$(identify -format %w $TMP/ph-earth.png); EH=$(identify -format %h $TMP/ph-earth.png)
magick -size ${EW}x${EH} xc:black -fill white -draw "ellipse $((EW/2)),$((EH/2)) $((EW*46/100)),$((EH*46/100)) 0,360" -blur 0x34 -clamp -level 30%,70% $TMP/ph-em.png
apply_mask $TMP/ph-earth.png $TMP/ph-em.png $TMP/ph-earth-f.png
magick $TMP/ph-sky.png -gravity East -geometry +60-210 $TMP/ph-earth-f.png -compose Over -composite $TMP/ph-1.png
hline_mask ${PHW} ${PHH} 900 160 $TMP/ph-fade-m.png
magick -size ${PHW}x${PHH} xc:"$C0" $TMP/ph-fade-m.png -alpha off -compose CopyOpacity -composite $TMP/ph-fade.png
magick $TMP/ph-1.png $TMP/ph-fade.png -compose Over -composite -quality 86 $OUT/pagehead-galaxy.webp
echo done-2
