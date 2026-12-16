
import {
  type ChatInputCommandInteraction,
  EmbedBuilder,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("rules")
  .setDescription("Muestra las normas del servidor.");

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  const embed = new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle("📜 Normas del servidor")
    .setDescription(
      "Para mantener una comunidad agradable y organizada, todos los miembros deben respetar las siguientes normas."
    )
    .addFields(
      {
        name: "01. Respeto",
        value: "Trata a todos los miembros con respeto. No se permiten insultos, acoso, discriminación ni amenazas.",
      },
      {
        name: "02. Spam y publicidad",
        value: "Evita el spam, el flood y la publicidad no autorizada.",
      },
      {
        name: "03. Contenido inapropiado",
        value: "No compartas contenido NSFW, violento o que incumpla las normas de Discord.",
      },
      {
        name: "04. Uso de canales",
        value: "Utiliza cada canal para el propósito indicado y respeta sus reglas específicas.",
      },
      {
        name: "05. Privacidad",
        value: "No compartas información personal propia o de otros sin autorización.",
      },
      {
        name: "06. Indicaciones del staff",
        value: "Respeta las decisiones del equipo de moderación. Si tienes algún problema, utiliza los canales correspondientes.",
      },
      {
        name: "07. Uso de bots",
        value: "No abuses de comandos, automatizaciones ni exploits de los bots del servidor.",
      },
      {
        name: "08. Cumplimiento de Discord",
        value: "Todos los miembros deben cumplir los Términos de Servicio y las Normas de la Comunidad de Discord.",
      },
    )
    .setFooter({
      text: `${interaction.guild?.name ?? "Servidor"} • El incumplimiento puede conllevar sanciones.`,
    })
    .setTimestamp();

  await interaction.reply({
    embeds: [embed],
    flags: MessageFlags.Ephemeral,
  });
}