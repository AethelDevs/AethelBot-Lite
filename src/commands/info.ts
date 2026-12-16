import {
  type ChatInputCommandInteraction,
  EmbedBuilder,
  MessageFlags,
  SlashCommandBuilder,
  PermissionFlagsBits
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("info")
  .setDescription("Muestra la info del servidor.")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {

  if (!interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
    await interaction.reply({
      content: "No tienes permiso para ejecutar este comando.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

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
      { name: "Version del Bot", value: `v0.1`, inline: true}
    )
    .setTimestamp();

  if (guild.iconURL()) {
    embed.setThumbnail(guild.iconURL());
  } else {
    embed.setThumbnail(interaction.user.displayAvatarURL());
  }

  await interaction.reply({ embeds: [embed] });
}
