
import {
  ActivityType,
  type Client,
  Events,
  REST,
  Routes,
} from "discord.js";

import { loadConfig } from "../config.js";
import { getCommands } from "./interactionCreate.js";

const config = loadConfig();

export async function onReady(client: Client<true>): Promise<void> {

  const activities = [
    { name: "Demostration | AethelDevs", type: ActivityType.Playing },
    { name: `Prefix ${config.prefix} or / | Live Demo`, type: ActivityType.Listening }
  ];

  let activitiesIndex = 0;

  client.user.setStatus("idle");
  client.user.setActivity(activities[activitiesIndex].name, {
    type: activities[activitiesIndex].type
  });

  setInterval(() => {
    activitiesIndex = (activitiesIndex + 1) % activities.length;

    client.user.setStatus("idle");
    client.user.setActivity(activities[activitiesIndex].name, {
      type: activities[activitiesIndex].type
    });

  }, 15_000);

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
