import type {
  MessageReaction,
  PartialMessageReaction,
  PartialUser,
  User,
} from "discord.js";

import {
  handleVerificationReaction,
  handleVerificationReactionRemove,
} from "../features/verification.js";

export async function onMessageReactionAdd(
  reaction: MessageReaction | PartialMessageReaction,
  user: User | PartialUser,
): Promise<void> {
  try {
    await handleVerificationReaction(reaction, user);
  } catch (error) {
    console.error("Error procesando la verificacion:", error);
  }
}

export async function onMessageReactionRemove(
  reaction: MessageReaction | PartialMessageReaction,
  user: User | PartialUser,
): Promise<void> {
  try {
    await handleVerificationReactionRemove(reaction, user);
  } catch (error) {
    console.error("Error quitando el rol de verificacion:", error);
  }
}