<p align="center">
 <img src="docs/banner.png" alt="AethelBot Lite Banner" width="100%" />
</p>

<h1 align="center">AethelBot Lite</h1>

<p align="center">
 <strong>Un bot de Discord modular, ligero y extensible.</strong>
 <br />
 Desarrollado con TypeScript y Discord.js como demostración de arquitectura modular e integración con la API de Discord.
</p>

<p align="center">
 <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
 <img src="https://img.shields.io/badge/Discord.js-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js" />
 <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
 <img src="https://img.shields.io/badge/Proyecto-Demo-64748b?style=for-the-badge" alt="Demo" />
</p>

<p align="center">
 <a href="#introducción">Introducción</a> •
 <a href="#características">Características</a> •
 <a href="#arquitectura">Arquitectura</a> •
 <a href="#comandos-disponibles">Comandos</a> •
 <a href="#instalación-y-configuración">Instalación</a>
</p>

---

<h2 align="center">Introducción</h2>

<p align="center">
 <strong>AethelBot Lite</strong> es un proyecto de demostración desarrollado bajo <strong>AethelDevs</strong>, orientado a explorar prácticas de desarrollo de bots para Discord mediante una arquitectura modular.
 <br /><br />
 Su implementación utiliza TypeScript y Discord.js para gestionar comandos slash, eventos e interacciones, manteniendo cada responsabilidad organizada en módulos independientes.
 <br /><br />
 El objetivo es proporcionar una base ligera, comprensible y extensible que permita experimentar con diferentes funcionalidades de Discord sin concentrar toda la lógica de la aplicación en un único archivo.
</p>

<h2 align="center">Características</h2>

<p align="center">   <strong>Carga dinámica de comandos</strong>   <br />   Descubrimiento automático de módulos desde el directorio de comandos.   <br /><br />   <strong>Comandos slash</strong>   <br />   Integración con el sistema de comandos de aplicaciones de Discord.   <br /><br />   <strong>Sincronización automática</strong>   <br />   Publicación de los comandos cargados en el servidor configurado.   <br /><br />   <strong>Arquitectura modular</strong>   <br />   Separación de comandos, eventos y funcionalidades.   <br /><br />   <strong>Gestión de interacciones</strong>   <br />   Procesamiento centralizado de comandos y botones.   <br /><br />   <strong>Sistema de roles</strong>   <br />   Interacción mediante botones para gestionar asignaciones de roles.   <br /><br />   <strong>Eventos de servidor</strong>   <br />   Gestión de inicialización y entrada de nuevos miembros.   <br /><br />   <strong>Manejo de errores</strong>   <br />   Control de excepciones durante la ejecución de comandos e interacciones. </p>

<h2 align="center">Tecnologías</h2>

<p align="center">
 <strong>TypeScript</strong> · Lenguaje principal.
 <br />
 <strong>Node.js</strong> · Entorno de ejecución.
 <br />
 <strong>Discord.js</strong> · Integración con Discord.
 <br />
 <strong>REST API</strong> · Registro y sincronización de comandos.
 <br />
 <strong>pnpm</strong> · Gestión de dependencias.
</p>

<h2 align="center">Arquitectura</h2>

<p align="center">
 AethelBot Lite utiliza una organización modular para mantener separadas las responsabilidades de cada componente.
</p>

<table align="center">
<tr>
<td>

```text
src/
├── commands/
│   ├── info.ts
│   ├── ping.ts
│   ├── rules.ts
│   └── verifycation.ts
│
├── events/
│   ├── onReady.ts
│   ├── interactionCreate.ts
│   ├── messageReactionAdd.ts
│   └── guildMemberAdd.ts
│
├── features/
│   ├── roles.ts (Por Inplementar)
│   └── verification.ts
│
├── config.ts
└── index.ts
```

</td>
</tr>
</table>

<h3 align="center">Componentes principales</h3>

<table align="center">
 <thead>
   <tr>
     <th align="center">Directorio / Archivo</th>
     <th align="center">Responsabilidad</th>
   </tr>
 </thead>
 <tbody>
   <tr>
     <td align="center"><code>commands/</code></td>
     <td align="center">Definición y ejecución de comandos slash.</td>
   </tr>
   <tr>
     <td align="center"><code>events/</code></td>
     <td align="center">Controladores de eventos de Discord.</td>
   </tr>
   <tr>
     <td align="center"><code>features/</code></td>
     <td align="center">Implementación de funcionalidades adicionales.</td>
   </tr>
   <tr>
     <td align="center"><code>config.ts</code></td>
     <td align="center">Gestión de la configuración.</td>
   </tr>
   <tr>
     <td align="center"><code>index.ts</code></td>
     <td align="center">Inicialización de la aplicación y registro de eventos.</td>
   </tr>
 </tbody>
</table>

<h3 align="center">Sistema de comandos dinámicos</h3>

<p align="center">
 El cargador de comandos permite descubrir e importar automáticamente los módulos disponibles, evitando la necesidad de registrar manualmente cada comando en el controlador de interacciones.
 <br /><br />
 Cada comando mantiene una estructura independiente con su definición y su función de ejecución.
</p>

<table align="center">
<tr>
<td>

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

</td>
</tr>
</table>

<p align="center">
 Este enfoque facilita la incorporación de nuevos comandos y mantiene el sistema preparado para futuras ampliaciones.
</p>

<h2 align="center">Comandos disponibles</h2>

<table align="center">
 <thead>
   <tr>
     <th align="center">Comando</th>
     <th align="center">Descripción</th>
   </tr>
 </thead>
 <tbody>
   <tr>
     <td align="center"><code>/info</code></td>
     <td align="center">Muestra información básica del servidor.</td>
   </tr>
   <tr>
     <td align="center"><code>/ping</code></td>
     <td align="center">Comprueba la latencia del bot.</td>
   </tr>
   <tr>
     <td align="center"><code>/rules</code></td>
     <td align="center">Presenta las normas del servidor.</td>
   </tr>
   <tr>
     <td align="center"><code>/verifycation</code></td>
     <td align="center">Envía el panel de verificación por reacción.</td>
   </tr>
 </tbody>
</table>

<h2 align="center">Sistema de eventos</h2>

<p align="center">
 Los eventos se encuentran separados del punto de entrada para facilitar su mantenimiento y evolución.
</p>

<table align="center">
 <thead>
   <tr>
     <th align="center">Evento</th>
     <th align="center">Función</th>
   </tr>
 </thead>
 <tbody>
   <tr>
     <td align="center"><code>onReady</code></td>
     <td align="center">Ejecuta las acciones de inicialización cuando el cliente está listo.</td>
   </tr>
   <tr>
     <td align="center"><code>interactionCreate</code></td>
     <td align="center">Procesa comandos slash y botones interactivos.</td>
   </tr>
   <tr>
     <td align="center"><code>guildMemberAdd</code></td>
     <td align="center">Gestiona la entrada de nuevos miembros.</td>
   </tr>
   <tr>
     <td align="center"><code>messageReactionAdd</code></td>
     <td align="center">Asigna el rol de miembro al reaccionar en el panel de verificación.</td>
   </tr>
 </tbody>
</table>

<h2 align="center">Capturas de pantalla</h2>

<p align="center">
 Una muestra visual de las funcionalidades implementadas en AethelBot Lite.
</p>

<h3 align="center">Perfil del bot</h3>

<p align="center">
 <img src="docs/bot_profile.png" alt="Perfil de AethelBot Lite" width="85%" />
</p>

<h3 align="center">Información del servidor</h3>

<p align="center">
 <img src="docs/info_command.png" alt="Comando de información del servidor" width="85%" />
</p>

<h3 align="center">Normas del servidor</h3>

<p align="center">
 <img src="docs/rules_command.png" alt="Comando de normas" width="85%" />
</p>

<h3 align="center">Comprobación de latencia</h3>

<p align="center">
 <img src="docs/ping_command.png" alt="Comando de latencia" width="85%" />
</p>

<h3 align="center">Sistema de bienvenida</h3>

<p align="center">
 <img src="docs/welcome_event.png" alt="Evento de bienvenida" width="85%" />
</p>

<h2 align="center">Instalación y configuración</h2>

<h3 align="center">Requisitos previos</h3>

<p align="center">
 Node.js
 <br />
 pnpm o npm
 <br />
 Una aplicación de Discord con un bot configurado
 <br />
 Un servidor de Discord donde puedas gestionar comandos de aplicaciones
</p>

<h3 align="center">1. Clonar el repositorio</h3>

<table align="center">
<tr>
<td>

```bash
git clone https://github.com/AethelDevs/AethelBot-Lite.git

cd AethelBot-Lite
```

</td>
</tr>
</table>

<h3 align="center">2. Instalar dependencias</h3>

<table align="center">
<tr>
<td>

```bash
pnpm install
```

</td>
</tr>
</table>

<p align="center">También puedes utilizar npm:</p>

<table align="center">
<tr>
<td>

```bash
npm install
```

</td>
</tr>
</table>

<h3 align="center">3. Configurar el entorno</h3>

<p align="center">
 Crea un archivo <code>.env</code> en la raíz del proyecto y proporciona las variables requeridas por <code>src/config.ts</code>.
 <br /><br />
 <strong>Variables necesarias:</strong>
 <br />
 Token de autenticación del bot.
 <br />
 ID del servidor de Discord.
 <br />
 <br />
 ID del rol de Verificacion
 <br />
 <br />
 ID del rol de Staff encargado de la espuesta de tickets
 <br />
 <br />
  ID de la categoria donde van los tickets
 <br />
 <br />
  ID del rol de staff los +pendientes
 <br />
 ID del rol que se asigna al verificarse (<code>VERIFIED_ROLE_ID</code>).
 <br /><br />
 <strong>Seguridad:</strong> el archivo <code>.env</code> contiene credenciales privadas. No debe incluirse en los commits ni publicarse en el repositorio.
</p>

<h3 align="center">4. Ejecutar en desarrollo</h3>

<p align="center">
 Utiliza el script de desarrollo definido en <code>package.json</code>.
</p>

<table align="center">
<tr>
<td>

```bash
pnpm dev
```

</td>
</tr>
</table>

<h3 align="center">5. Compilar el proyecto</h3>

<table align="center">
<tr>
<td>

```bash
pnpm build
```

</td>
</tr>
</table>

<p align="center">
 Para producción, ejecuta el archivo compilado mediante el script correspondiente de <code>package.json</code>.
</p>

<h2 align="center">Objetivos de desarrollo</h2>

<p align="center">
 Este proyecto funciona como un entorno de demostración para explorar y aplicar conceptos como:
 <br /><br />
 Arquitectura modular y separación de responsabilidades.
 <br />
 Desarrollo de aplicaciones con TypeScript.
 <br />
 Programación orientada a eventos.
 <br />
 Integración con APIs externas.
 <br />
 Gestión de interacciones de Discord.
 <br />
 Automatización del registro de comandos.
 <br />
 Organización y mantenimiento de proyectos.
</p>

<h2 align="center">Sobre AethelDevs</h2>

<p align="center">
 <strong>AethelDevs</strong> es una iniciativa independiente enfocada en el desarrollo de software, sistemas y automatización.
 <br /><br />
 A través de proyectos como AethelBot Lite, exploramos soluciones técnicas, desarrollamos herramientas y experimentamos con diferentes tecnologías y enfoques de ingeniería de software.
</p>

<p align="center">
 <strong>AETHELDEVS</strong>
 <br />
 DEVELOPMENT • SYSTEMS • AUTOMATION
 <br /><br />
 <a href="https://github.com/AethelDevs">
      <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
    </a>
</p>

---

<p align="center">
 Desarrollado por <strong>AethelDevs</strong>.
 <br />
 <sub>Construido para aprender, experimentar y evolucionar.</sub>
</p>
