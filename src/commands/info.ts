import {
  type ChatInputCommandInteraction,
  EmbedBuilder,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("info")
  .setDescription("Muestra la info del servidor.");

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  const { guild } = interaction;

  if (!guild) {
    await interaction.reply({
      content: "Este comando solo puede usarse dentro de un servidor.",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const embed = new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle(guild.name)
    .addFields(
      { name: "Miembros", value: `${guild.memberCount}`, inline: true },
      { name: "ID del Servidor", value: `${guild.id}`, inline: true },
    )
    .setTimestamp();

  if (guild.iconURL()) {
    embed.setThumbnail(guild.iconURL());
  }

  await interaction.reply({ embeds: [embed] });
}
