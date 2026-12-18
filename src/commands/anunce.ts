import {
    type ChatInputCommandInteraction,
    EmbedBuilder,
    MessageFlags,
    SlashCommandBuilder,
    PermissionFlagsBits,
    ChannelType,
    TextChannel,
    NewsChannel
} from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("anunce")
    .setDescription("Envia un anuncio a un canal espesifico.")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addChannelOption((opcion) =>
        opcion
            .setName("canal")
            .setDescription("Canal donde se enviara el anuncio")
            .addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement)
            .setRequired(true)
    )
    .addStringOption((option) =>
        option
            .setName("mensaje")
            .setDescription("Contenido del Anuncio")
            .setRequired(true)
    )
    .addStringOption((option) =>
        option
            .setName("titulo")
            .setDescription("Titulo del Anuncio")
            .setRequired(false)
    );

export async function execute(
    interaction: ChatInputCommandInteraction,
): Promise<void> {

    const { guild } = interaction;

    if (!interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
        await interaction.reply({
            content: "No tienes permiso para ejecutar este comando.",
            flags: MessageFlags.Ephemeral,
        });

        return;
    }

    if (!guild) {
        await interaction.reply({
            content: "Este comando solo puede usarse dentro de un servidor.",
            flags: MessageFlags.Ephemeral,
        });
        return;
    }


    const channel = interaction.options.getChannel("canal", true) as
        | TextChannel
        | NewsChannel;

    const mensaje = interaction.options.getString("mensaje", true);
    const titulo = interaction.options.getString("titulo") ?? "📢 Anuncio";

    const embed = new EmbedBuilder()
        .setColor(0x0f172a)
        .setTitle(titulo)
        .setDescription(mensaje)
        .setThumbnail(interaction.client.user.displayAvatarURL())
        .setFooter({
            text: `Enviado por ${interaction.user.tag}`,
            iconURL: interaction.user.displayAvatarURL()
        })
        .setTimestamp();

    try {
        await channel.send({ embeds: [embed] });

        await interaction.reply({
            content: `✅ Anuncio enviado Correctamente a ${channel}.`,
            flags: MessageFlags.Ephemeral
        });
    } catch (error) {
        await interaction.reply({
            content: `❌ No se pudo enviar el anuncio a ${channel}. Verifica que tenga permisos para ver y enviar mensajes en el canal`,
            flags: MessageFlags.Ephemeral
        });
    }
}
