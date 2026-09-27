export interface Credit {
  id?: string;
  category?: string;
  personName: string;
  task?: string;
}

export interface TeamMember {
  id?: string;
  name: string;
  role: string;
  avatarUrl?: string;
  discordTag?: string;
}