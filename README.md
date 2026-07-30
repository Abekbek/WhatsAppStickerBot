# WhatsApp Sticker Bot

A WhatsApp bot that converts images into low-res / pixelated ("burik") stickers when requested with the `.st` command. Built with [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) and [Sharp](https://sharp.pixelplumbing.com/).

## Features

- Converts images to low-resolution / pixelated ("burik") stickers
- Triggered specifically when sending `.st` (replying to an image or as an image caption)
- Resizes images to 512×512 (WhatsApp sticker standard) with nearest-neighbor pixelation
- Persistent login via `LocalAuth` — scan the QR code only once
- Fast image processing with Sharp

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/chatbot-wa.git
   cd chatbot-wa
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Usage

1. Start the bot:

   ```bash
   node index.js
   ```

2. A QR code will appear in the terminal. Open **WhatsApp** on your phone, go to **Settings → Linked Devices → Link a Device**, and scan the QR code.

3. Once connected, you'll see `Bot is ready to use!` in the terminal.

4. To make a sticker:
   - Reply to any image message with `.st`
   - Or send an image with `.st` as the caption

## Switching WhatsApp Accounts

To link the bot to a different WhatsApp number:

1. Stop the bot (`Ctrl + C`).
2. Delete the saved session folder:

   ```bash
   rm -rf .wwebjs_auth
   ```

3. Start the bot again with `node index.js` and scan the new QR code.

## Dependencies

| Package | Description |
|---|---|
| [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) | WhatsApp Web API client |
| [qrcode](https://www.npmjs.com/package/qrcode) | QR code generator for terminal display |
| [sharp](https://sharp.pixelplumbing.com/) | High-performance image processing |

## Project Structure

```
chatbot-wa/
├── index.js          # Main bot logic
├── package.json      # Project metadata & dependencies
├── .wwebjs_auth/     # Saved login session (auto-generated)
├── .wwebjs_cache/    # Browser cache (auto-generated)
└── README.md
```

## Troubleshooting

### `Protocol error: Execution context was destroyed`

This is a known compatibility issue. Try the following:

1. Delete the cache and auth folders:
   ```bash
   rm -rf .wwebjs_auth .wwebjs_cache
   ```
2. Run `node index.js` again.

### QR code not appearing

If the bot prints `Bot is ready to use!` without showing a QR code, it means a previous session is still active. Delete `.wwebjs_auth` to force a new QR code.

## License

ISC
