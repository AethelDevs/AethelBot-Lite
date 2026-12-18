import {
    type ChatInputCommandInteraction,
    type GuildMember,
    EmbedBuilder,
    MessageFlags,
    SlashCommandBuilder,
    PermissionFlagsBits,
    time,
    TimestampStyles,
} from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("user")
    .setDescription("Muestra la información del usuario")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addUserOption((option) =>
        option
            .setName("usuario")
            .setDescription("Usuario del que quieres ver la información")
            .setRequired(false),
    );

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

    const targetUser = interaction.options.getUser("usuario") ?? interaction.user;

    let member: GuildMember | null = null;
    try {
        member = await guild.members.fetch(targetUser.id);
    } catch {
        member = null;
    }

    const embed = new EmbedBuilder()
        .setColor(member?.displayColor || 0x5865f2)
        .setTitle(`👤 ${targetUser.tag}'s info.`)
        .setDescription("Información pública del usuario.")
        .setThumbnail(targetUser.displayAvatarURL())
        .addFields(
            { name: "🆔 ID", value: `\`${targetUser.id}\``, inline: false },
            {
                name: "📅 Cuenta creada",
                value: time(targetUser.createdAt, TimestampStyles.RelativeTime),
                inline: false,
            },
        )
        .setTimestamp();

    if (member) {
        if (member.joinedAt) {
            embed.addFields({
                name: "📥 Se unió",
                value: time(member.joinedAt, TimestampStyles.RelativeTime),
                inline: false,
            });
        }

        const roles = member.roles.cache
            .filter((role) => role.id !== guild.id)
            .sort((a, b) => b.position - a.position)
            .map((role) => role.toString());

        const rolesText = roles.length > 0 ? roles.join(" ") : "ninguno";
        const truncatedRoles =
            rolesText.length > 1000 ? `${rolesText.slice(0, 997)}...` : rolesText;

        embed.addFields({
            name: `🎭 Roles (${roles.length})`,
            value: truncatedRoles,
            inline: false,
        });
    }

    await interaction.reply({ embeds: [embed] });
}
