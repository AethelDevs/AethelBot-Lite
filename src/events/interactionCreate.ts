import {
  type ChatInputCommandInteraction,
  type Interaction,
  MessageFlags,
} from "discord.js";
import * as infoCommand from "../commands/info.js";
import * as pingCommand from "../commands/ping.js";
import { handleRoleButton, ROLE_BUTTON_PREFIX } from "../features/roles.js";

const commands = new Map<
  string,
  { execute: (interaction: ChatInputCommandInteraction) => Promise<void> }
>([
  [pingCommand.data.name, pingCommand],
  [infoCommand.data.name, infoCommand],
]);

export async function onInteractionCreate(
  interaction: Interaction,
): Promise<void> {
  if (interaction.isChatInputCommand()) {
    const command = commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`Error ejecutando /${interaction.commandName}:`, error);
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

  if (
    interaction.isButton() &&
    interaction.customId.startsWith(ROLE_BUTTON_PREFIX)
  ) {
    try {
      await handleRoleButton(interaction);
    } catch (error) {
      console.error("Error procesando botón de rol:", error);
    }
  }
}
