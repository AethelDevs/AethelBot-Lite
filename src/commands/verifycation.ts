import {
  type ChatInputCommandInteraction,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import {
  buildVerificationEmbed,
  VERIFY_EMOJI,
} from "../features/verification.js";

export const data = new SlashCommandBuilder()
  .setName("verifycation")
  .setDescription("Envia el panel de verificacion")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  if (!interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
    await interaction.reply({
      content: "No tienes permiso",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const { guild, channel } = interaction;

  if (!guild || !channel?.isSendable()) {
    await interaction.reply({
      content: "Este comando solo puede usarse en un canal de texto",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const panel = await channel.send({
    embeds: [buildVerificationEmbed(guild.name)],
  });

  await panel.react(VERIFY_EMOJI);

  await interaction.reply({
    content: "Panel de verificación enviado.",
    flags: MessageFlags.Ephemeral,
  });
}
