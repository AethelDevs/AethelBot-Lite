import { EmbedBuilder, type GuildMember } from "discord.js";

export async function onGuildMemberAdd(member: GuildMember): Promise<void> {
  const channel = member.guild.systemChannel;
  if (!channel?.isTextBased()) return;

  const embed = new EmbedBuilder()
    .setColor(0x1e293b)
    .setTitle("¡Bienvenido a AethelDevs!")
    .setDescription(
      `Hola ${member}, nos alegra tenerte en **${member.guild.name}**.`,
    )
    .setThumbnail(member.user.displayAvatarURL())
    .setTimestamp();

  await channel.send({ embeds: [embed] });
}
