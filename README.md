# Voice Scheme Guide

Everyday access for all: speak or type in **English, Telugu or Hindi** and get government schemes
you can use, with benefits, who can apply, and how to apply.

**Live demo:** https://voice-scheme-guide.vercel.app
(Open in **Google Chrome** for voice input. No login, no installation, no API key.)

## Try it in 1 minute

1. Open the live demo and choose a language: English, తెలుగు or हिन्दी.
2. Tap the big **microphone** and say, for example, "I am a farmer".
   The answer is **read aloud automatically**: a short intro, then the first matching scheme.
3. Or **type** a question (or tap a picture such as Farmer, Student or Pension).
   Typed searches show the answer on screen only, with no voice.
4. Tap **Listen** on any card to hear that scheme, or **Listen to all**.
5. Tap **Share on WhatsApp** to send a scheme to someone.

## How voice works

| How you search | What happens |
| --- | --- |
| Microphone | Results appear and are spoken aloud automatically |
| Keyboard or picture tiles | Results appear on screen only. Tap **Listen** if you want to hear them |

Helpful messages are shown if the microphone is blocked, missing, or not supported in the browser.
Text size can be changed with the **A A A** buttons.

## Run it yourself

Pick one option. None needs an API key or a `.env` file.

**Option 1: Python (simplest).** Open a terminal inside the `public` folder:

```bash
py -m http.server 3000 --bind 127.0.0.1
```

(On Mac or Linux use `python3 -m http.server 3000`.) Then open http://127.0.0.1:3000

**Option 2: Docker.** From the project root:

```bash
docker compose up --build
```

Then open http://localhost:3000. To change the port, copy `.env.example` to `.env` and edit `PORT`.

The microphone only works on `localhost` or on an `https://` address.

## How it works

- `public/schemes.js` holds the scheme data in 3 languages plus search keywords.
- `public/app.js` matches what the person says to schemes (offline keyword matching, no AI key).
  It uses the browser's Speech Recognition for the microphone and Speech Synthesis to read answers aloud.
- `public/index.html` and `public/style.css` are the page and its design (large touch targets, high contrast).
- Deployed as a static site on Vercel. The Docker option serves the same files with nginx.

## Privacy

- The app has no server code or database. We do not store or collect your questions or your voice.
- Only your language and text size choice are saved, inside your own browser.
- Voice input uses your browser's speech service. In Chrome, the audio is sent to Google to turn it into text.

## Notes

- Voice input works best in Chrome. Edge, Firefox and Safari may not support it fully.
  Typing and the picture tiles work in every browser.
- Voice input needs an internet connection.
- Read-aloud needs a voice for the language installed on the device. If there is none,
  the text is still shown.
- Scheme details are summaries. Rules and amounts change, so always confirm on the official
  website or at your local government office before applying.
