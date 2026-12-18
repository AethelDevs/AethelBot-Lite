import { EmbedBuilder, type Message } from "discord.js";

import { handlePendientes } from "../features/pendientes.js";
import { hasFullAccess } from "../features/permissions.js";
import { buildTicketPanel } from "../features/tickets.js";
import {
  buildVerificationEmbed,
  VERIFY_EMOJI,
} from "../features/verification.js";

const PREFIX = "+";

type PrefixCommand = {
  names: string[];
  description: string;
  adminOnly: boolean;
  run: (message: Message<true>, args: string[]) => Promise<void>;
};

const prefixCommands: PrefixCommand[] = [
  {
    names: ["verification", "verifycation"],
    description: "Envia el panel de verify",
    adminOnly: true,
    run: async (message) => {
      if (!message.channel.isSendable()) return;

      const panel = await message.channel.send({
        embeds: [buildVerificationEmbed(message.guild.name)],
      });

      await panel.react(VERIFY_EMOJI);
    },
  },
  {
    names: ["ticket", "tickets"],
    description: "Envia el panel para abrir los tickets",
    adminOnly: true,
    run: async (message) => {
      if (!message.channel.isSendable()) return;

      await message.channel.send(buildTicketPanel(message.guild.name));
    },
  },
  {
    names: ["pendientes", "pendiente"],
    description: "Muestra las tareas pendientes del team (+pendientes @user/all)",
    adminOnly: false,
    run: handlePendientes,
  },
  {
    names: ["help"],
    description: "Muestra los comandos disponibles",
    adminOnly: false,
    run: async (message) => {
      const isAdmin = hasFullAccess(message.author.id, message.member);

      const available = prefixCommands.filter(
        (command) => !command.adminOnly || isAdmin,
      );

      const embed = new EmbedBuilder()
        .setColor(0x0f172a)
        .setTitle("📖 Comandos disponibles")
        .setDescription(
          available
            .map(
              (command) =>
                `**${PREFIX}${command.names[0]}** · ${command.description}`,
            )
            .join("\n"),
        )
        .setTimestamp();

      await message.reply({ embeds: [embed] });
    },
  },
];

export async function onMessageCreate(message: Message): Promise<void> {
  if (message.author.bot || !message.inGuild()) return;
  if (!message.content.startsWith(PREFIX)) return;

  const [rawName, ...args] = message.content
    .slice(PREFIX.length)
    .trim()
    .split(/\s+/);
  const name = rawName?.toLowerCase();
  const command = prefixCommands.find((item) => item.names.includes(name ?? ""));

  if (!command) return;

  try {
    if (
      command.adminOnly &&
      !hasFullAccess(message.author.id, message.member)
    ) {
      await message.reply("No tienes permiso para ejecutar este comando");
      return;
    }

    await command.run(message, args);

    if (command.adminOnly) {
      await message.delete().catch(() => null);
    }
  } catch (error) {
    console.error(`Error ejecutando ${PREFIX}${name}:`, error);
    await message.reply("Ocurrio un error al ejecutar este comando");
  }
}