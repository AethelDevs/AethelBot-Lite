import {
  type ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("ping")
  .setDescription("Verifica que el bot AethelBot Lite responde correctamente.");

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  const latency = Math.round(interaction.client.ws.ping);
  await interaction.reply({
    content: `🏓 Pong! La latencia de la API: **${latency}ms**`,
    flags: MessageFlags.Ephemeral,
  });
}
