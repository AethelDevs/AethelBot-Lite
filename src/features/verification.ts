import {
  EmbedBuilder,
  type MessageReaction,
  type PartialMessageReaction,
  type PartialUser,
  type User,
} from "discord.js";

import { loadConfig } from "../config.js";

const config = loadConfig();

export const VERIFY_EMOJI = "✅";
export const VERIFY_FOOTER = "AethelDevs • Verification";

export function buildVerificationEmbed(guildName: string) {
  return new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle("✅ Verify")
    .setDescription(
      `Bienvenido **${guildName}**.\n\nPara acceder al resto de canales, reacciona con ${VERIFY_EMOJI} a este mensaje.`,
    )
    .setFooter({ text: VERIFY_FOOTER });
}

export async function handleVerificationReaction(
  reaction: MessageReaction | PartialMessageReaction,
  user: User | PartialUser,
): Promise<void> {
  if (user.bot) return;
  if (reaction.emoji.name !== VERIFY_EMOJI) return;

  const message = reaction.message.partial
    ? await reaction.message.fetch()
    : reaction.message;

  if (message.author?.id !== message.client.user.id) return;
  if (message.embeds[0]?.footer?.text !== VERIFY_FOOTER) return;
  if (!message.guild) return;

  const member = await message.guild.members.fetch(user.id);
  if (member.roles.cache.has(config.verifiedRoleId)) return;

  await member.roles.add(config.verifiedRoleId);
}

export async function handleVerificationReactionRemove(
  reaction: MessageReaction | PartialMessageReaction,
  user: User | PartialUser,
): Promise<void> {
  if (user.bot) return;
  if (reaction.emoji.name !== VERIFY_EMOJI) return;

  const message = reaction.message.partial
    ? await reaction.message.fetch()
    : reaction.message;

  if (message.author?.id !== message.client.user.id) return;
  if (message.embeds[0]?.footer?.text !== VERIFY_FOOTER) return;
  if (!message.guild) return;

  const member = await message.guild.members.fetch(user.id);
  if (!member.roles.cache.has(config.verifiedRoleId)) return;

  await member.roles.remove(config.verifiedRoleId);
}