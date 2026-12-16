# AethelBot Lite

\<p align="center">
&#x20; \<img src="images/banner.png" alt="AethelBot Lite Banner" width="100%" />
\</p>

\<p align="center">   \<strong>Un bot de Discord modular, ligero y extensible.\</strong>   \<br />   Desarrollado con TypeScript y Discord.js como demostración de arquitectura modular e integración con la API de Discord. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" alt="TypeScript" />   \<img src="[https://img.shields.io/badge/Discord.js-5865F2?style=for-the-badge&logo=discord&logoColor=white](https://img.shields.io/badge/Discord.js-5865F2?style=for-the-badge\&logo=discord\&logoColor=white)" alt="Discord.js" />   \<img src="[https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" alt="Node.js" />   \<img src="[https://img.shields.io/badge/Proyecto-Demo-64748b?style=for-the-badge](https://img.shields.io/badge/Proyecto-Demo-64748b?style=for-the-badge)" alt="Demo" /> \</p>

\<p align="center">   \<a href="#-introducción">Introducción\</a> •   \<a href="#-características">Características\</a> •   \<a href="#-arquitectura">Arquitectura\</a> •   \<a href="#-comandos">Comandos\</a> •   \<a href="#-instalación">Instalación\</a> \</p>

---

## Introducción

**AethelBot Lite** es un proyecto de demostración desarrollado bajo **AethelDevs**, orientado a explorar prácticas de desarrollo de bots para Discord mediante una arquitectura modular.

Su implementación utiliza TypeScript y Discord.js para gestionar comandos slash, eventos e interacciones, manteniendo cada responsabilidad organizada en módulos independientes.

El objetivo es proporcionar una base ligera, comprensible y extensible que permita experimentar con diferentes funcionalidades de Discord sin concentrar toda la lógica de la aplicación en un único archivo.

## Características

- **Carga dinámica de comandos:** descubrimiento automático de módulos desde el directorio de comandos.
- **Comandos slash:** integración con el sistema de comandos de aplicaciones de Discord.
- **Sincronización automática:** publicación de los comandos cargados en el servidor configurado.
- **Arquitectura modular:** separación de comandos, eventos y funcionalidades.
- **Gestión de interacciones:** procesamiento centralizado de comandos y botones.
- **Sistema de roles:** interacción mediante botones para gestionar asignaciones de roles.
- **Eventos de servidor:** gestión de inicialización y entrada de nuevos miembros.
- **Manejo de errores:** control de excepciones durante la ejecución de comandos e interacciones.

## Tecnologías

| Tecnología | Utilización                            |
| ---------- | -------------------------------------- |
| TypeScript | Lenguaje principal.                    |
| Node.js    | Entorno de ejecución.                  |
| Discord.js | Integración con Discord.               |
| REST API   | Registro y sincronización de comandos. |
| pnpm       | Gestión de dependencias.               |

## Arquitectura

AethelBot Lite utiliza una organización modular para mantener separadas las responsabilidades de cada componente.

```text
src/
├── commands/
│   ├── info.ts
│   ├── ping.ts
│   └── rules.ts
│
├── events/
│   ├── ready.ts
│   ├── interactionCreate.ts
│   └── guildMemberAdd.ts
│
├── features/
│   └── roles.ts
│
├── config.ts
└── index.ts
```

### Componentes principales

| Directorio / Archivo | Responsabilidad                                        |
| -------------------- | ------------------------------------------------------ |
| `commands/`          | Definición y ejecución de comandos slash.              |
| `events/`            | Controladores de eventos de Discord.                   |
| `features/`          | Implementación de funcionalidades adicionales.         |
| `config.ts`          | Gestión de la configuración.                           |
| `index.ts`           | Inicialización de la aplicación y registro de eventos. |

### Sistema de comandos dinámicos

El cargador de comandos permite descubrir e importar automáticamente los módulos disponibles, evitando la necesidad de registrar manualmente cada comando en el controlador de interacciones.

Cada comando mantiene una estructura independiente con su definición y su función de ejecución.

```ts
export const data = new SlashCommandBuilder()
  .setName("example")
  .setDescription("Comando de ejemplo.");

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  await interaction.reply("¡Hola, Discord!");
}
```

Este enfoque facilita la incorporación de nuevos comandos y mantiene el sistema preparado para futuras ampliaciones.

## Comandos disponibles

| Comando  | Descripción                              |
| -------- | ---------------------------------------- |
| `/info`  | Muestra información básica del servidor. |
| `/ping`  | Comprueba la latencia del bot.           |
| `/rules` | Presenta las normas del servidor.        |

## Sistema de eventos

Los eventos se encuentran separados del punto de entrada para facilitar su mantenimiento y evolución.

| Evento              | Función                                                              |
| ------------------- | -------------------------------------------------------------------- |
| `ready`             | Ejecuta las acciones de inicialización cuando el cliente está listo. |
| `interactionCreate` | Procesa comandos slash y botones interactivos.                       |
| `guildMemberAdd`    | Gestiona la entrada de nuevos miembros.                              |

## Capturas de pantalla

Una muestra visual de las funcionalidades implementadas en AethelBot Lite.

### Perfil del bot

\<p align="center">
&#x20; \<img src="bot_profile.png" alt="Perfil de AethelBot Lite" width="85%" />
\</p>

### Información del servidor

\<p align="center">
&#x20; \<img src="images/info_command.png" alt="Comando de información del servidor" width="85%" />
\</p>

### Normas del servidor

\<p align="center">
&#x20; \<img src="images/rules_command.png" alt="Comando de normas" width="85%" />
\</p>

### Comprobación de latencia

\<p align="center">
&#x20; \<img src="images/ping_command.png" alt="Comando de latencia" width="85%" />
\</p>

### Sistema de bienvenida

\<p align="center">
&#x20; \<img src="welcome_event.png" alt="Evento de bienvenida" width="85%" />
\</p>

## Instalación y configuración

### Requisitos previos

- Node.js.
- pnpm o npm.
- Una aplicación de Discord con un bot configurado.
- Un servidor de Discord donde puedas gestionar comandos de aplicaciones.

### 1. Clonar el repositorio

```bash
git clone https://github.com/AethelDevs/AethelBot-Lite.git

cd AethelBot-Lite
```

### 2. Instalar dependencias

```bash
pnpm install
```

También puedes utilizar npm:

```bash
npm install
```

### 3. Configurar el entorno

Crea un archivo `.env` en la raíz del proyecto y proporciona las variables requeridas por `src/config.ts`.

Se necesita configurar:

- El token de autenticación del bot.
- El ID del servidor de Discord.

**Seguridad:** el archivo `.env` contiene credenciales privadas. No debe incluirse en los commits ni publicarse en el repositorio.

### 4. Ejecutar en desarrollo

Utiliza el script de desarrollo definido en `package.json`.

```bash
pnpm dev
```

### 5. Compilar el proyecto

```bash
pnpm build
```

Para producción, ejecuta el archivo compilado mediante el script correspondiente de `package.json`.

## Objetivos de desarrollo

Este proyecto funciona como un entorno de demostración para explorar y aplicar conceptos como:

- Arquitectura modular y separación de responsabilidades.
- Desarrollo de aplicaciones con TypeScript.
- Programación orientada a eventos.
- Integración con APIs externas.
- Gestión de interacciones de Discord.
- Automatización del registro de comandos.
- Organización y mantenimiento de proyectos.

## Sobre AethelDevs

**AethelDevs** es una iniciativa independiente enfocada en el desarrollo de software, sistemas y automatización.

A través de proyectos como AethelBot Lite, exploramos soluciones técnicas, desarrollamos herramientas y experimentamos con diferentes tecnologías y enfoques de ingeniería de software.

\<p align="center">
&#x20; \<strong>AETHELDEVS\</strong>
&#x20; \<br />
&#x20; DEVELOPMENT • SYSTEMS • AUTOMATION
&#x20; \<br />\<br />
&#x20; \<a href="[https://github.com/AethelDevs](https://github.com/AethelDevs)">GitHub\</a>
\</p>

---

\<p align="center">
&#x20; Desarrollado por \<strong>AethelDevs\</strong>.
&#x20; \<br />
&#x20; \<sub>Construido para aprender, experimentar y evolucionar.\</sub>
\</p>
