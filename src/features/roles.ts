import {
  ActionRowBuilder,
  ButtonBuilder,
  type ButtonInteraction,
  ButtonStyle,
  type GuildMember,
  MessageFlags,
} from "discord.js";

export const ROLE_BUTTON_PREFIX = "role_toggle:";

export function buildRoleSelectorRow(
  roles: Array<{ id: string; label: string }>,
) {
  const buttons = roles.map((role) =>
    new ButtonBuilder()
      .setCustomId(`${ROLE_BUTTON_PREFIX}${role.id}`)
      .setLabel(role.label)
      .setStyle(ButtonStyle.Secondary),
  );

  return new ActionRowBuilder<ButtonBuilder>().addComponents(buttons);
}

export async function handleRoleButton(
  interaction: ButtonInteraction,
): Promise<void> {
  if (!interaction.guild || !interaction.member) return;

  const roleId = interaction.customId.replace(ROLE_BUTTON_PREFIX, "");
  const member = interaction.member as GuildMember;
  const role = interaction.guild.roles.cache.get(roleId);

  if (!role) {
    await interaction.reply({
      content: "El rol configurado ya no existe en este servidor.",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (member.roles.cache.has(roleId)) {
    await member.roles.remove(roleId);
    await interaction.reply({
      content: `Se te ha removido el rol **${role.name}**.`,
      flags: MessageFlags.Ephemeral,
    });
  } else {
    await member.roles.add(roleId);
    await interaction.reply({
      content: `Se te ha asignado el rol **${role.name}**.`,
      flags: MessageFlags.Ephemeral,
    });
  }
}
