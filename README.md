# ⛏️ Minecraft AFK Bot

\<p align="center">   \<img src="[https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Mineflayer-2.37.1-green?style=for-the-badge](https://img.shields.io/badge/Mineflayer-2.37.1-green?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)" /> \</p>

\<p align="center">   \<b>A lightweight Minecraft AFK bot built with JavaScript and Mineflayer.\</b>   \<br>   Automatically connects to a Minecraft server and performs random movements to keep the character active. \</p>

---

## 📖 About

**Minecraft AFK Bot** is a simple automation project developed in JavaScript using [Mineflayer](https://github.com/PrismarineJS/mineflayer).

The bot connects to a Minecraft server and periodically performs randomized actions, helping keep the character active without requiring constant manual input.

## ✨ Features

- 🤖 Automatic server connection.
- 🚶 Random movement in four directions.
- 🎲 Randomized movement intervals.
- 👀 Random camera rotation.
- 🖱️ Automatic item activation.
- ⚙️ External JSON configuration.
- 💻 Lightweight Node.js application.

## 🛠️ Technologies

| Technology | Purpose                   |
| ---------- | ------------------------- |
| JavaScript | Main programming language |
| Node.js    | JavaScript runtime        |
| Mineflayer | Minecraft bot framework   |
| JSON       | Configuration management  |

## 📥 Installation

### 1. Clone the repository

```bash
git clone https://github.com/V1ctorAraujo/afkbot_Minecraft.git
```

### 2. Enter the project directory

```bash
cd afkbot_Minecraft
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the bot

Open `config.json` and configure your server information:

```json
{
  "ip": "your-server-ip",
  "port": 25565,
  "name": "afkbot"
}
```

### 5. Start the bot

```bash
npm start
```

## ⚙️ Configuration

| Parameter | Description                                             |
| --------- | ------------------------------------------------------- |
| `ip`      | Minecraft server address                                |
| `port`    | Server port (currently not read by the connection code) |
| `name`    | Bot username                                            |

**Note:** The current `index.js` does not pass the configured port to Mineflayer, so the connection uses its default port.

## 📂 Project Structure

```text
afkbot_Minecraft/
│
├── index.js
├── config.json
├── package.json
├── package-lock.json
├── Procfile
└── README.md
```

## 🔄 How It Works

1. Reads the server configuration from `config.json`.
2. Connects to the Minecraft server.
3. Waits for the bot to spawn.
4. Selects a random movement direction.
5. Rotates the camera randomly.
6. Activates the selected movement.
7. Repeats the process using randomized intervals.

## 🚀 Deployment

The repository includes a `Procfile`:

```text
worker: node index.js
```

This allows compatible hosting platforms to recognize the application as a worker process.

## ⚠️ Disclaimer

This project is intended for educational purposes and personal use.

Always respect the rules and policies of the Minecraft servers you connect to.

## 👨‍💻 Author

**Victor Araujo**

- GitHub: [@V1ctorAraujo](https://github.com/V1ctorAraujo)
- Repository: [afkbot-Minecraft](https://github.com/V1ctorAraujo/afkbot-Minecraft)

---

\<p align="center">
&#x20; Made with 💜 and JavaScript.
&#x20; \<br>
&#x20; ⭐ If you like this project, consider giving it a star!
\</p>
