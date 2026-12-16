
import {
  Client,
  Events,
  GatewayIntentBits
} from "discord.js";

import { loadConfig } from "./config.js";
import { onGuildMemberAdd } from "./events/guildMemberAdd.js";
import {
  loadCommands,
  onInteractionCreate,
} from "./events/interactionCreate.js";
import { onReady } from "./events/onReady.js";

const config = loadConfig();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

await loadCommands();

client.on(Events.GuildMemberAdd, onGuildMemberAdd);
client.on(Events.InteractionCreate, onInteractionCreate);
client.on(Events.ClientReady, onReady)

await client.login(config.token);