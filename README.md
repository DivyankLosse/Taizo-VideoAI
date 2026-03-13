# Taizo VideoAI
> **An AI Short Video Generator & Auto Scheduler**

A comprehensive SaaS platform that uses AI to automatically generate short-form videos (for TikTok, Instagram Reels, YouTube Shorts, LinkedIn, etc.) from text prompts, blogs, tweets, or scripts. The platform also auto-schedules and publishes videos across social media platforms.

The goal is to help content creators, marketers, startups, and agencies scale short-form content creation automatically.

## 🚀 Key Features

*   **Text → Short Video:** Generate 9:16, 1:1, or 16:9 vertical/short videos from text, urls, or tweets.
*   **AI Voiceover & Avatars:** Human-like TTS and customized AI avatars.
*   **Auto B-Roll & Music:** Context-aware background stock footage and AI-generated music.
*   **Captions & Subtitles:** Word-by-word dynamic, styled captions.
*   **Multi-Platform Auto Scheduler:** Drag-and-drop calendar scheduling for TikTok, Reels, YouTube Shorts, and X.
*   **Comprehensive Analytics:** Track engagement and get AI growth insights.

## 🏗️ Architecture Stack (2026 Target)

*   **Frontend:** Next.js 15, React 19, Tailwind CSS v4, Framer Motion
*   **Backend:** Python FastAPI / Node.js (NestJS)
*   **Database:** PostgreSQL 16 (UUIDv7, partitioned analytics), Redis 7
*   **AI Pipeline:** OpenAI GPT-4o, ElevenLabs TTS, Runway Gen-3/Sora, OpenAI Whisper
*   **Infrastructure:** AWS ECS / Fly.io, Cloudflare R2, distributed Token Buckets for AI rate limiting

## 📖 Complete SaaS Blueprint
For the full system architecture, database schema, AI pipeline, pricing details, and API design, see the complete technical blueprint document included in this repository.

## 🛠️ Local Development
Currently set up with a Vite/React frontend stub.

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev
```

## 📄 License
MIT License
