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
    sortOrder: 0,
  },
  {
    id: "gwen9p1",
    name: "gwen9p1",
    role: "Traduction & Correction",
    category: "trans",
    discordId: "1245424439420780633",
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

export function getDiscordAvatarUrl(discordId: string): string {
  return `https://cdn.discordapp.com/embed/avatars/${parseInt(discordId) % 5}.png`;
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
