import {
  Client,
  Events,
  GatewayIntentBits,
  Partials,
} from "discord.js";

import { loadConfig } from "./config.js";
import { onGuildMemberAdd } from "./events/guildMemberAdd.js";
import {
  loadCommands,
  onInteractionCreate,
} from "./events/interactionCreate.js";
import { onMessageCreate } from "./events/messageCreate.js";
import {
  onMessageReactionAdd,
  onMessageReactionRemove,
} from "./events/messageReactionAdd.js";
import { onReady } from "./events/onReady.js";

const config = loadConfig();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

await loadCommands();

client.on(Events.GuildMemberAdd, onGuildMemberAdd);
client.on(Events.MessageCreate, onMessageCreate);
client.on(Events.MessageReactionAdd, onMessageReactionAdd);
client.on(Events.MessageReactionRemove, onMessageReactionRemove);
client.on(Events.InteractionCreate, onInteractionCreate);
client.on(Events.ClientReady, onReady)

await client.login(config.token);