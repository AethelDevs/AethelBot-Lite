export interface BotConfig {
  token: string;
  guildId: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): BotConfig {
  const token = env.DISCORD_TOKEN?.trim();
  const guildId = env.GUILD_ID?.trim();

  if (!token) {
    throw new Error("Falta la variable de entorno obligatoria: DISCORD_TOKEN");
  }

  if (!guildId) {
    throw new Error("Falta la variable de entorno obligatoria: GUILD_ID");
  }

  return { token, guildId };
}
