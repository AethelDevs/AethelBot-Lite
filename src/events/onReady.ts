
import {
  type Client,
  Events,
  REST,
  Routes,
} from "discord.js";

import { loadConfig } from "../config.js";
import { getCommands } from "./interactionCreate.js";

const config = loadConfig();

export async function onReady(client: Client<true>): Promise<void> {

    client.user.setActivity("Demostration | AethelDevs");
    client.user.setStatus("idle");

  console.log("--------------------------------");
  console.log(`Bot: ${client.user.tag}`);
  console.log(`ID: ${client.user.id}`);
  console.log(`Servidores: ${client.guilds.cache.size}`);
  console.log("--------------------------------");

  console.log(`Conectado como ${client.user.tag}`);

  try {
    const rest = new REST().setToken(config.token);

    const commandsPayload = getCommands().map((command) =>
      command.data.toJSON(),
    );

    await rest.put(
      Routes.applicationGuildCommands(
        client.user.id,
        config.guildId,
      ),
      {
        body: commandsPayload,
      },
    );

    console.log(
      `${commandsPayload.length} comandos slash sincronizados.`,
    );
  } catch (error) {
    console.error("Error sincronizando comandos slash:", error);
  }
}
