export interface BotConfig {
  token: string;
  guildId: string;
  prefix: string;
  verifiedRoleId: string;
  ticketStaffRoleId: string;
  ticketCategoryId?: string;
  teamRoleId?: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): BotConfig {
  const token = env.DISCORD_TOKEN?.trim();
  const guildId = env.GUILD_ID?.trim();
  const prefix = env.BOT_PREFIX?.trim();
  const verifiedRoleId = env.VERIFIED_ROLE_ID?.trim();
  const ticketStaffRoleId = env.TICKET_STAFF_ROLE_ID?.trim();
  const ticketCategoryId = env.TICKET_CATEGORY_ID?.trim() || undefined;
  const teamRoleId = env.TEAM_ROLE_ID?.trim() || undefined;

  if (!token) {
    throw new Error("Falta la variable de entorno obligatoria: DISCORD_TOKEN");
  }

  if (!guildId) {
    throw new Error("Falta la variable de entorno obligatoria: GUILD_ID");
  }

  if (!prefix) {
    throw new Error("Falta la variable de entorno: BOT_PREFIX");
  }

  if (!verifiedRoleId) {
    throw new Error(
      "Falta la variable de entorno obligatoria: VERIFIED_ROLE_ID",
    );
  }

  if (!ticketStaffRoleId) {
    throw new Error(
      "Falta la variable de entorno obligatoria: TICKET_STAFF_ROLE_ID",
    );
  }

  return {
    token,
    guildId,
    prefix,
    verifiedRoleId,
    ticketStaffRoleId,
    ticketCategoryId,
    teamRoleId,
  };
}