import { EmbedBuilder, type GuildMember, type Message } from "discord.js";

import { loadConfig } from "../config.js";

const config = loadConfig();

const USO = "Uso: +pendientes @usuario o all. Agrega expl al final para ver una demos";

type Pendiente = {
  titulo: string;
  prioridad: string;
  dias: number;
};

const EJEMPLOS: Pendiente[] = [
  { titulo: "Revisar el panel de tickets", prioridad: "Alta", dias: 1 },
  { titulo: "Actualizar la documentacion del bot", prioridad: "Media", dias: 3 },
  { titulo: "Probar el sistema de verificacion", prioridad: "Baja", dias: 7 },
];

function fecha(dias: number): string {
  const unix = Math.floor(Date.now() / 1000) + dias * 86400;
  return `<t:${unix}:R>`;
}

function detalle(tareas: Pendiente[]): string {
  return tareas
    .map(
      (tarea, index) =>
        `**${String(index + 1).padStart(2, "0")}. ${tarea.titulo}**\nPrioridad: ${tarea.prioridad} - Entrega: ${fecha(tarea.dias)}`,
    )
    .join("\n\n");
}

function buildSinPendientes(member: GuildMember) {
  return new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle(`Pendientes de ${member.displayName}`)
    .setDescription(`${member.displayName} no tiene pendiente nada`)
    .setThumbnail(member.displayAvatarURL())
    .setTimestamp();
}

function buildDemo(member: GuildMember) {
  return new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle(`Pendientes de ${member.displayName}`)
    .setDescription(detalle(EJEMPLOS))
    .addFields({
      name: "Total",
      value: `${EJEMPLOS.length} tareas pendientes`,
    })
    .setThumbnail(member.displayAvatarURL())
    .setFooter({ text: "Demostracion - datos de ejemplo" })
    .setTimestamp();
}

function buildTodosSinPendientes(total: number) {
  return new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle("Pendientes del equipo")
    .setDescription(
      `Ningun miembro del equipo tiene pendientes (${total} miembros revisados)`,
    )
    .setTimestamp();
}

function buildTodosDemo(team: GuildMember[]) {
  const embed = new EmbedBuilder()
    .setColor(0x0f172a)
    .setTitle("Pendientes del equipo")
    .setDescription(`Miembros con tareas pendientes: ${Math.min(team.length, 3)}`)
    .setFooter({ text: "Demostracion - datos de ejemplo" })
    .setTimestamp();

  team.slice(0, 3).forEach((member, index) => {
    embed.addFields({
      name: member.displayName,
      value: detalle(EJEMPLOS.slice(0, 3 - index)),
    });
  });

  return embed;
}

export async function handlePendientes(
  message: Message<true>,
  args: string[],
): Promise<void> {
  const demo = args.at(-1)?.toLowerCase() === "expl";
  const target = (demo ? args.slice(0, -1) : args)[0]?.toLowerCase();

  if (!target) {
    await message.reply(USO);
    return;
  }

  if (!config.teamRoleId) {
    await message.reply("Falta configurar TEAM_ROLE_ID en el .env.");
    return;
  }

  const role = message.guild.roles.cache.get(config.teamRoleId);

  if (!role) {
    await message.reply("El rol Team configurado ya no existe en este servidor.");
    return;
  }

  if (target === "all") {
    await message.guild.members.fetch();
    const team = [...role.members.values()];

    if (team.length === 0) {
      await message.reply("No hay miembros con el rol Team.");
      return;
    }

    await message.reply({
      embeds: [demo ? buildTodosDemo(team) : buildTodosSinPendientes(team.length)],
    });
    return;
  }

  const member = message.mentions.members?.first();

  if (!member) {
    await message.reply(USO);
    return;
  }

  if (!member.roles.cache.has(role.id)) {
    await message.reply(`${member.displayName} no pertenece al equipo`);
    return;
  }

  await message.reply({
    embeds: [demo ? buildDemo(member) : buildSinPendientes(member)],
  });
}