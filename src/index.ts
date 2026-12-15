import { Client, Events, GatewayIntentBits, REST, Routes } from "discord.js";
import * as infoCommand from "./commands/info.js";
import * as pingCommand from "./commands/ping.js";
import { loadConfig } from "./config.js";
import { onGuildMemberAdd } from "./events/guildMemberAdd.js";
import { onInteractionCreate } from "./events/interactionCreate.js";

const config = loadConfig();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

client.once(Events.ClientReady, async (readyClient) => {
  console.log(`Conectado como ${readyClient.user.tag}`);

  const rest = new REST().setToken(config.token);
  const commandsPayload = [
    pingCommand.data.toJSON(),
    infoCommand.data.toJSON(),
  ];

  try {
    await rest.put(
      Routes.applicationGuildCommands(readyClient.user.id, config.guildId),
      {
        body: commandsPayload,
      },
    );
    console.log("Comandos slash sincronizados con el servidor.");
  } catch (error) {
    console.error("Error sincronizando comandos slash:", error);
  }
});

client.on(Events.GuildMemberAdd, onGuildMemberAdd);
client.on(Events.InteractionCreate, onInteractionCreate);

client.login(config.token);
