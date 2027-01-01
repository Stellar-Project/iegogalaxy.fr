export interface PatchVersion {
  id: string;
  version: string;
  date: string;
  size: string;
  supernovaLink?: string;
  bigbangLink?: string;
  /** Lien vers le patcher Windows, s'il existe. */
  patcherWindowsLink?: string;
  /** Lien vers le patcher Nintendo 3DS, s'il existe. */
  patcher3DSLink?: string;
  /** Lien vers le patcher Linux, s'il existe. */
  patcherLinuxLink?: string;
  changelog: string[];
  isLatest: boolean;
}

export const patches: PatchVersion[] = [
  {
    id: "2.0",
    version: "2.0",
    date: "1er janvier 2027",
    size: "1,40 Go",
    supernovaLink: "https://download.iegogalaxy.fr/v2.0/patch/patch_supernova_fr.zip",
    bigbangLink: "https://download.iegogalaxy.fr/v2.0/patch/patch_bigbang_fr.zip",
    // Les patchers Windows, Nintendo 3DS et Linux ne sont pas encore disponibles :
    // renseigne patcherWindowsLink / patcher3DSLink / patcherLinuxLink quand ils
    // le seront, la page de téléchargement les affichera automatiquement.
    changelog: [
      "Traduction très largement augmentée : 4 153 phrases en français, contre 959 dans la version 1.0.",
      "2 037 fichiers de l'archive principale mis à jour, dont 284 images.",
      "Polices du jeu, incrustations de noms de techniques et écran de chargement revus.",
      "Installation inchangée.",
    ],
    isLatest: true,
  },
  {
    id: "1.0",
    version: "1.0",
    date: "28 juin 2024",
    size: "1,08 Go",
    supernovaLink: "https://download.iegogalaxy.fr/v1.0/patch/patch_supernova_fr.zip",
    bigbangLink: "https://download.iegogalaxy.fr/v1.0/patch/patch_bigbang_fr.zip",
    changelog: [
      "Correction du bug de la Gare d'Inazuma où il était impossible de prendre le train.",
      "Correction d'un bug : lorsque vous parlez à Sky sur le terrain, le jeu se fige avec les joueurs animés.",
      "Correction du bug au chapitre 5 où le jeu crash au moment où Zak tire avec son Totem.",
      "Correction d'un bug dans les derniers chapitres où l'animation de JP n'était pas présente pendant un match.",
      "Traduction des textes des différents menus du jeu, des bonus, du Multi, et plus.",
      "Traduction des icônes sur les menus du jeu.",
    ],
    isLatest: false,
  },
];

export function getLatestPatch(): PatchVersion | undefined {
  return patches.find(patch => patch.isLatest);
}

export function getAllPatches(): PatchVersion[] {
  return patches.sort((a, b) => {
    return b.version.localeCompare(a.version);
  });
}