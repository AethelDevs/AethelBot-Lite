import {
  type ChatInputCommandInteraction,
  type Interaction,
  type SlashCommandBuilder,
  MessageFlags,
} from "discord.js";

import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import {
  handleRoleButton,
  ROLE_BUTTON_PREFIX,
} from "../features/roles.js";
import {
  handleTicketButton,
  TICKET_CLOSE_ID,
  TICKET_OPEN_ID,
} from "../features/tickets.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type Command = {
  data: SlashCommandBuilder;
  execute: (
    interaction: ChatInputCommandInteraction,
  ) => Promise<void>;
};

const commands = new Map<string, Command>();

// Cargar comandos automáticamente.
export async function loadCommands(): Promise<void> {
  const commandsPath = path.resolve(__dirname, "../commands");

  // Detectar si se ejecuta TypeScript o JavaScript compilado.
  const extension = path.extname(__filename);

  const files = await readdir(commandsPath);

  const commandFiles = files.filter((file) =>
    file.endsWith(extension),
  );

  commands.clear();

  for (const file of commandFiles) {
    try {
      const filePath = path.join(commandsPath, file);

      const commandModule = await import(
        pathToFileURL(filePath).href
      );

      if (
        !commandModule.data ||
        typeof commandModule.data.toJSON !== "function" ||
        typeof commandModule.execute !== "function"
      ) {
        console.warn(`Comando inválido: ${file}`);
        continue;
      }

      const command = commandModule as Command;

      if (commands.has(command.data.name)) {
        console.warn(
          `Comando duplicado: /${command.data.name}`,
        );
        continue;
      }

      commands.set(command.data.name, command);

      console.log(`Comando cargado: /${command.data.name}`);
    } catch (error) {
      console.error(`Error cargando ${file}:`, error);
    }
  }

  console.log(`Total de comandos cargados: ${commands.size}`);
}

// Obtener comandos para sincronizarlos con Discord.
export function getCommands(): Command[] {
  return Array.from(commands.values());
}

// Gestionar interacciones.
export async function onInteractionCreate(
  interaction: Interaction,
): Promise<void> {
  // Comandos slash.
  if (interaction.isChatInputCommand()) {
    const command = commands.get(interaction.commandName);

    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(
        `Error ejecutando /${interaction.commandName}:`,
        error,
      );

      const replyPayload = {
        content: "Ocurrió un error al ejecutar este comando.",
        flags: MessageFlags.Ephemeral,
      } as const;

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(replyPayload);
      } else {
        await interaction.reply(replyPayload);
      }
    }

    return;
  }

  // Botones de selección de roles.
  if (
    interaction.isButton() &&
    interaction.customId.startsWith(ROLE_BUTTON_PREFIX)
  ) {
    try {
      await handleRoleButton(interaction);
    } catch (error) {
      console.error("Error procesando botón de rol:", error);

      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({
          content: "No se pudo procesar esta interacción.",
          flags: MessageFlags.Ephemeral,
        });
      }
    }
  }

  // Botones de tickets.
  if (
    interaction.isButton() &&
    (interaction.customId === TICKET_OPEN_ID ||
      interaction.customId === TICKET_CLOSE_ID)
  ) {
    try {
      await handleTicketButton(interaction);
    } catch (error) {
      console.error("Error procesando boton de ticket:", error);

      const payload = {
        content: "No se pudo procesar esta interaccion",
        flags: MessageFlags.Ephemeral,
      } as const;

      if (interaction.deferred || interaction.replied) {
        await interaction.followUp(payload);
      } else {
        await interaction.reply(payload);
      }
    }
  }
}