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
    try {
        const bodyText = (message.body || '').trim().toLowerCase();
        if (bodyText !== '.st') return;

        let targetMedia = null;

        if (message.hasQuotedMsg) {
            const quotedMsg = await message.getQuotedMessage();
            if (quotedMsg && quotedMsg.hasMedia) {
                targetMedia = await quotedMsg.downloadMedia();
            }
        } else if (message.hasMedia) {
            targetMedia = await message.downloadMedia();
        }

        if (!targetMedia || !targetMedia.mimetype || !targetMedia.mimetype.startsWith('image/')) {
            return;
        }

        const buffer = Buffer.from(targetMedia.data, 'base64');

        // Buat efek burik / turun resolusi (pixelated):
        // 1. Downscale ke ukuran kecil (48x48)
        // 2. Upscale ke 512x512 menggunakan nearest neighbor interpolation
        // 3. Simpan sebagai WebP dengan kualitas kompresi rendah
        const stickerBuffer = await sharp(buffer)
            .resize(48, 48, {
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .resize(512, 512, {
                kernel: sharp.kernel.nearest,
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .webp({ quality: 10 })
            .toBuffer();

        const sticker = new MessageMedia(
            'image/webp',
            stickerBuffer.toString('base64')
        );

        await client.sendMessage(message.from, sticker, { sendMediaAsSticker: true });
    } catch (err) {
        console.error('Error processing sticker:', err);
    }
});

client.initialize();