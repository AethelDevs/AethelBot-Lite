import {
  ActionRowBuilder,
  ButtonBuilder,
  type ButtonInteraction,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  type GuildMember,
  MessageFlags,
  PermissionFlagsBits,
} from "discord.js";

import { loadConfig } from "../config.js";
import { isOwner } from "./permissions.js";

const config = loadConfig();

export const TICKET_OPEN_ID = "ticket_open";
export const TICKET_CLOSE_ID = "ticket_close";
const TOPIC_PREFIX = "ticket:";

export function buildTicketPanel(guildName: string) {
  const embed = new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle("🎫 Soporte")
    .setDescription(
      `¿Necesitas ayuda en **${guildName}**?\n\nAbre ticket para hablar privado con el staff.`,
    );

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId(TICKET_OPEN_ID)
      .setLabel("Abrir ticket")
      .setEmoji("🎫")
      .setStyle(ButtonStyle.Primary),
  );

  return { embeds: [embed], components: [row] };
}

export async function handleTicketButton(
  interaction: ButtonInteraction,
): Promise<void> {
  if (interaction.customId === TICKET_OPEN_ID) {
    await openTicket(interaction);
  } else if (interaction.customId === TICKET_CLOSE_ID) {
    await closeTicket(interaction);
  }
}

async function openTicket(interaction: ButtonInteraction): Promise<void> {
  const { guild, user } = interaction;
  if (!guild) return;

  await interaction.deferReply({ flags: MessageFlags.Ephemeral });

  const topic = `${TOPIC_PREFIX}${user.id}`;
  const existing = guild.channels.cache.find(
    (channel) => channel.type === ChannelType.GuildText && channel.topic === topic,
  );

  if (existing) {
    await interaction.editReply(`Ya tienes un ticket abierto: ${existing}`);
    return;
  }

  const allow = [
    PermissionFlagsBits.ViewChannel,
    PermissionFlagsBits.SendMessages,
    PermissionFlagsBits.ReadMessageHistory,
  ];

  const channel = await guild.channels.create({
    name: `ticket-${user.username}`,
    type: ChannelType.GuildText,
    parent: config.ticketCategoryId,
    topic,
    permissionOverwrites: [
      { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
      { id: user.id, allow },
      { id: config.ticketStaffRoleId, allow },
      {
        id: interaction.client.user.id,
        allow: [...allow, PermissionFlagsBits.ManageChannels],
      },
    ],
  });

  const embed = new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle("🎫 Ticket abierto")
    .setDescription(
      `Hola ${user}, cuentanos tu caso y el staff te atendera en breve`,
    )
    .setTimestamp();

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId(TICKET_CLOSE_ID)
      .setLabel("Cerrar ticket")
      .setEmoji("🔒")
      .setStyle(ButtonStyle.Danger),
  );

  await channel.send({
    content: `${user} <@&${config.ticketStaffRoleId}>`,
    embeds: [embed],
    components: [row],
  });

  await interaction.editReply(`Tu ticket fue creado: ${channel}`);
}

async function closeTicket(interaction: ButtonInteraction): Promise<void> {
  const { channel } = interaction;
  if (!interaction.guild || !channel || channel.type !== ChannelType.GuildText) {
    return;
  }

  if (!channel.topic?.startsWith(TOPIC_PREFIX)) return;

  const ownerId = channel.topic.slice(TOPIC_PREFIX.length);
  const member = interaction.member as GuildMember;
  const isStaff = member.roles.cache.has(config.ticketStaffRoleId);

  if (member.id !== ownerId && !isStaff && !isOwner(member.id)) {
    await interaction.reply({
      content: "No tienes permiso",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  await interaction.reply("🔒 El ticket se cerrara en 3s");
  await new Promise((resolve) => setTimeout(resolve, 3000));
  await channel.delete();
}