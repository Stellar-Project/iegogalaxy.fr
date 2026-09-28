export interface PatchVersion {
  id: string;
  version: string;
  date: string;
  size: string;
  supernovaLink?: string;
  bigbangLink?: string;
  patcherWindowsLink?: string;
  patcher3DSLink?: string;
  supernovaRomLink?: string;
  bigbangRomLink?: string;
  supernovaRomSize?: string;
  bigbangRomSize?: string;
  changelog: string[];
  isLatest: boolean;
}

export const patches: PatchVersion[] = [
  {
    id: "1.0",
    version: "1.0",
    date: "28 Juin 2024",
    size: "1,08 Go",
    supernovaLink: "https://download.iegogalaxy.fr/latest/patch/patch_supernova_fr.zip",
    bigbangLink: "https://download.iegogalaxy.fr/latest/patch/patch_bigbang_fr.zip",
    patcherWindowsLink: "https://github.com/Stellar-Project/IEGOGALAXY_PATCHER_FR",
    patcher3DSLink: "https://github.com/Stellar-Project/IEGOGALAXY_PATCHER_3DS_FR",
    supernovaRomLink: "#",
    bigbangRomLink: "#",
    supernovaRomSize: "?",
    bigbangRomSize: "?",
    changelog: [
      "Correction du bug de la Gare d'Inazuma où il était impossible de prendre le train.",
      "Correction d'un bug : lorsque vous parlez à Sky sur le terrain, le jeu se fige avec les joueurs animés.",
      "Correction du bug au chapitre 5 où le jeu crash au moment où Zak tire avec son Totem.",
      "Correction d'un bug dans les derniers chapitres où l'animation de JP n'était pas présente pendant un match.",
      "Traduction des textes des différents menus du jeu, des bonus, du Multi, et plus.",
      "Traduction des icônes sur les menus du jeu.",
    ],
    isLatest: true,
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