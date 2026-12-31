export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'lead' | 'trans' | 'tech' | 'voice' | 'other';
  discordId?: string;
  avatarUrl?: string;
  sortOrder: number;
}

export const teamMembers: TeamMember[] = [
  {
    id: "rinzler",
    name: "Rinzler",
    role: "Chef de Projet",
    category: "lead",
    discordId: "590070698140237826",
    avatarUrl: "/assets/team/rinzler.png",
    sortOrder: 0,
  },
  {
    id: "gwen9p1",
    name: "gwen9p1",
    role: "Traduction & Correction",
    category: "trans",
    discordId: "1245424439420780633",
    avatarUrl: "/assets/team/gwen9p1.png",
    sortOrder: 1,
  },
  {
    id: "hydra",
    name: "Hydra",
    role: "Voix FR & Traduction",
    category: "trans",
    discordId: "1061296038650052688",
    sortOrder: 2,
  },
];

/**
 * Avatar d'un membre. Les vrais avatars Discord sont hébergés localement dans
 * `public/assets/team/` ; à défaut on retombe sur l'avatar par défaut de Discord,
 * choisi de façon stable à partir de l'identifiant.
 */
export function getDiscordAvatarUrl(discordId: string): string {
  return `/assets/team/default-${parseInt(discordId) % 5}.png`;
}

export function getTeamByCategory() {
  const grouped: Record<string, TeamMember[]> = {
    lead: [],
    trans: [],
    tech: [],
    voice: [],
    other: [],
  };

  teamMembers.forEach(member => {
    grouped[member.category].push(member);
  });

  Object.keys(grouped).forEach(key => {
    grouped[key].sort((a, b) => a.sortOrder - b.sortOrder);
  });

  return grouped;
}
