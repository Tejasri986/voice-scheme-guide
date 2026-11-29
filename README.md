# Voice Scheme Guide

Everyday access for all: speak or type in **English, Telugu or Hindi** and get government schemes
you can use, with benefits, who can apply, and how to apply. Every result can be read aloud.

## Run (one command)

```bash
docker compose up --build
```

Then open http://localhost:3000

No API keys and no `.env` file are needed. To change the port, copy `.env.example` to `.env` and edit `PORT`.

## How it works

- `public/schemes.js` holds the scheme data in 3 languages plus search keywords.
- `public/app.js` matches what the person says to schemes (offline, no AI key), uses the browser's
  Speech Recognition for the microphone and Speech Synthesis to read answers aloud.
- Served by nginx in Docker.

## Notes

- Voice input works best in Chrome or Edge (needs internet for the browser's speech service).
  Typing always works.
- Read-aloud needs a voice for the language installed on the device. If not, the text is still shown.
- Scheme details are summaries. Always confirm on the official website.
