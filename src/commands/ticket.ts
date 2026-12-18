import {
  type ChatInputCommandInteraction,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import { buildTicketPanel } from "../features/tickets.js";

export const data = new SlashCommandBuilder()
  .setName("ticket")
  .setDescription("Envia el panel para abrir tickets de sopotte")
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

  await channel.send(buildTicketPanel(guild.name));

  await interaction.reply({
    content: "Panel de tickets enviado.",
    flags: MessageFlags.Ephemeral,
  });
}