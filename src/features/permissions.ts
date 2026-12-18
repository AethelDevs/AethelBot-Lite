// owner IDs
// ID de xbreidymv_: 876153249739210802
// ID de _leinnerr: 1094688813139370004

// Quisiera declararle mi amor, pero.. solo se declarar variables :c

import type { GuildMember } from "discord.js";
import { PermissionFlagsBits } from "discord.js";

export const OWNER_IDS = ["1094688813139370004", "876153249739210802"];

export function isOwner(userId: string): boolean {
  return OWNER_IDS.includes(userId);
}

export function hasFullAccess(
  userId: string,
  member: GuildMember | null,
): boolean {
  return (
    isOwner(userId) ||
    Boolean(member?.permissions.has(PermissionFlagsBits.Administrator))
  );
}