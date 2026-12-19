# ⛏️ Minecraft AFK Bot

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Mineflayer](https://img.shields.io/badge/Mineflayer-Latest-green?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-8A2BE2?style=for-the-badge)

**A lightweight and automated Minecraft AFK bot built with JavaScript and Mineflayer.**

Automatically connects to Minecraft servers, performs random movements, handles respawning, and reconnects after unexpected disconnections.

</div>

---

## 📖 About

**Minecraft AFK Bot** is a lightweight automation project developed using JavaScript, Node.js, and [Mineflayer](https://github.com/PrismarineJS/mineflayer).

Designed to keep a Minecraft character active, the bot connects to a configured server and performs randomized movements automatically.

Its configuration is managed through an external JSON file, making customization simple and straightforward.

## ✨ Features

- 🤖 Automatic Minecraft server connection.
- 🚶 Random movement in four directions.
- 🎲 Randomized movement intervals.
- 🔄 Automatic reconnection after disconnections.
- ❤️ Automatic respawning after death.
- ⚙️ External JSON configuration.
- 🔌 Custom server address and port.
- 💻 Lightweight Node.js application.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| JavaScript | Main programming language |
| Node.js | JavaScript runtime |
| Mineflayer | Minecraft bot framework |
| Minecraft Protocol | Server communication |
| JSON | Configuration management |

## 📋 Requirements

Before installing, make sure you have:

- [Node.js](https://nodejs.org/) (20 or newer).
- [Git](https://git-scm.com/).
- A Minecraft Java Edition server.
- npm (included with Node.js).

## 📥 Installation

### 1. Clone the repository

```bash
git clone https://github.com/V1ctorAraujo/afkbot-Minecraft.git
```

### 2. Enter the project directory

```bash
cd afkbot-Minecraft
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the bot

Open `config.json` and configure your server information:

```json
{
  "server": {
    "ip": "your-server-address",
    "port": 25565,
    "version": "auto"
  },
  "bot": {
    "username": "AFK_Bot",
    "autoReconnect": true,
    "autoRespawn": true,
    "reconnectDelay": 5000
  }
}
```

### 5. Start the bot

```bash
npm start
```

Alternatively:

```bash
node index.js
```

## ⚙️ Configuration

The bot uses `config.json` to manage its connection and behavior.

### Server settings

| Parameter | Description | Default |
|---|---|---|
| `ip` | Minecraft server address | Required |
| `port` | Minecraft server port | `25565` |
| `version` | Minecraft protocol version | `auto` |

### Bot settings

| Parameter | Description | Default |
|---|---|---|
| `username` | Bot's Minecraft username | `AFK_Bot` |
| `autoReconnect` | Enables automatic reconnection | `true` |
| `autoRespawn` | Enables automatic respawning | `true` |
| `reconnectDelay` | Delay before reconnecting (ms) | `5000` |

## 🔌 Server Compatibility

For servers running newer Minecraft versions, protocol compatibility may require additional server-side plugins.

Recommended plugins:

- [ViaVersion](https://modrinth.com/plugin/viaversion)
- [ViaBackwards](https://modrinth.com/plugin/viabackwards)
- [ViaRewind](https://modrinth.com/plugin/viarewind)

**Important:** Plugin requirements depend on the server version and the protocol used by the bot. These plugins must be installed on the server, not in the bot's Node.js project.

## 📂 Project Structure

```text
afkbot-Minecraft/
│
├── index.js
├── config.json
├── package.json
├── package-lock.json
├── Procfile
└── README.md
```

## 🔄 How It Works

1. Reads server and bot settings from `config.json`.
2. Establishes a connection to the Minecraft server.
3. Waits until the bot successfully spawns.
4. Selects a random movement direction.
5. Performs randomized movements.
6. Automatically handles death and respawning.
7. Attempts to reconnect after unexpected disconnections.

## 🚀 Deployment

The project includes a `Procfile` for compatible worker-based hosting platforms.

```text
worker: npm start
```

To deploy, use a hosting platform that supports persistent Node.js processes.

**Note:** Free hosting platforms may have execution limits, inactivity policies, or sleeping restrictions.

## ⚠️ Disclaimer

This project is intended for educational purposes and personal use.

- Server compatibility depends on the installed Minecraft protocol libraries.
- Server authentication requirements may apply.
- Always respect the rules and policies of the Minecraft servers you connect to.

## 👨‍💻 Author

**Victor Araujo**

- GitHub: [@V1ctorAraujo](https://github.com/V1ctorAraujo)
- Repository: [afkbot-Minecraft](https://github.com/V1ctorAraujo/afkbot-Minecraft)

---

<div align="center">

### Made with 💜 and JavaScript.

⭐ If you like this project, consider giving it a star!

</div>
