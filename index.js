const { Client, MessageMedia, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode');
const sharp = require('sharp');
const fs = require('fs');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--no-first-run',
            '--disable-extensions'
        ]
    },
    webVersionCache: {
        type: 'none'
    }
});

let qrShown = false;
client.on('qr', async qr => {
    if (qrShown) return;
    qrShown = true;
    const qrText = await qrcode.toString(qr, { type: 'terminal', small: true });
    console.log('Scan this QR code with your WhatsApp:\n');
    console.log(qrText);
});

client.on('ready', () => {
    console.log('Bot is ready to use!');
});

client.on('message', async message => {

    if (message.hasMedia) {
        const media = await message.downloadMedia();

        const buffer = Buffer.from(media.data, 'base64');

        const stickerBuffer = await sharp(buffer)
            .resize(512, 512, {
                fit: "contain",
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .webp()
            .toBuffer();

        const sticker = new MessageMedia(
            'image/webp',
            stickerBuffer.toString('base64')
        );

        client.sendMessage(message.from, sticker, { sendMediaAsSticker: true });
    }

});

client.initialize();