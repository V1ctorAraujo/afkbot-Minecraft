
const mineflayer = require('mineflayer');
const fs = require('fs');

const config = JSON.parse(
    fs.readFileSync('./config.json', 'utf8')
);

const server = config.server;
const settings = config.bot;

let bot;
let reconnectTimer = null;
let shuttingDown = false;

const actions = ['forward', 'back', 'left', 'right'];

let movementInterval = null;
let currentAction = null;

function createBot() {
    console.log(`[AFK] Conectando em ${server.ip}...`);

    bot = mineflayer.createBot({
        host: server.ip,
        port: server.port || 25565,
        username: settings.username,
        version: server.version === 'auto' ? false : server.version
    });

    bot.once('login', () => {
        console.log('[AFK] Login realizado!');
    });

    bot.once('spawn', () => {
        console.log('[AFK] Bot entrou no mundo!');

        if (settings.autoRespawn) {
            bot.on('death', () => {
                console.log('[AFK] Bot morreu. Aguardando respawn...');

                setTimeout(() => {
                    if (bot && bot.player) {
                        bot.respawn();
                    }
                }, 1000);
            });
        }

        startMovement();
    });

    bot.on('end', () => {
        console.log('[AFK] Conexão encerrada.');
        stopMovement();

        if (settings.autoReconnect && !shuttingDown) {
            reconnectTimer = setTimeout(() => {
                createBot();
            }, settings.reconnectDelay || 5000);
        }
    });

    bot.on('error', (error) => {
        console.log('[AFK] Erro:', error.message);
    });

    bot.on('kicked', (reason) => {
        console.log('[AFK] Expulso do servidor:', reason);
    });
}

function startMovement() {
    stopMovement();

    movementInterval = setInterval(() => {
        if (!bot || !bot.entity || bot.isSleeping) return;

        if (currentAction) {
            bot.setControlState(currentAction, false);
            currentAction = null;
            return;
        }

        currentAction = actions[
            Math.floor(Math.random() * actions.length)
        ];

        bot.setControlState(currentAction, true);

    }, 2000 + Math.random() * 5000);
}

function stopMovement() {
    if (movementInterval) {
        clearInterval(movementInterval);
        movementInterval = null;
    }

    if (bot && currentAction) {
        bot.setControlState(currentAction, false);
    }

    currentAction = null;
}

process.on('SIGINT', () => {
    console.log('\n[AFK] Encerrando bot...');

    shuttingDown = true;
    stopMovement();

    if (reconnectTimer) {
        clearTimeout(reconnectTimer);
    }

    if (bot && typeof bot.quit === 'function') {
    bot.quit('Encerrando bot');
}
    process.exit(0);
});

createBot();
