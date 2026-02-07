# Pater Familias Voice Agent Worker

This is the LiveKit voice agent worker for the Eternal Pater Familias consultation system.

## Quick Start

1. Read `DEPLOY.md` for complete deployment instructions
2. Get your credentials from LiveKit Cloud and xAI
3. Deploy to Railway (recommended) or Render/Heroku
4. Add environment variables
5. Test voice conversations

## What's Included

- `worker.ts` - Agent worker entry point
- `livekitAgent.ts` - Voice agent implementation with xAI Grok
- `package.json` - Dependencies and scripts
- `Procfile` - Railway/Heroku deployment configuration
- `.env.example` - Required environment variables template
- `DEPLOY.md` - Complete deployment guide

## Requirements

- Node.js 18+
- LiveKit Cloud account
- xAI API key

## Deployment Platforms

- **Railway** (Recommended) - Easiest, free tier available
- **Render** - Good alternative, free tier available
- **Heroku** - Reliable, $7/month minimum

See `DEPLOY.md` for detailed instructions for each platform.
