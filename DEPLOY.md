# Deploy Pater Familias Voice Agent to Railway

This package contains the LiveKit voice agent worker for the Eternal Pater Familias voice consultation system.

## What This Does

The agent worker:
- Connects to LiveKit Cloud
- Listens for incoming voice consultation requests
- Uses xAI Grok Voice API for speech-to-speech conversations
- Responds with the authoritative voice of Pater Familias

## Prerequisites

1. **LiveKit Cloud Account** - Get credentials from [cloud.livekit.io](https://cloud.livekit.io)
2. **xAI API Key** - Get from [console.x.ai](https://console.x.ai)
3. **Railway Account** - Sign up at [railway.app](https://railway.app) (free tier available)

## Deployment Steps

### Step 1: Prepare Your Credentials

You'll need these four environment variables:

```
LIVEKIT_URL=wss://your-project.livekit.cloud
LIVEKIT_API_KEY=APIxxxxxxxxxxxxxxxxx
LIVEKIT_API_SECRET=your-secret-here
XAI_API_KEY=xai-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 2: Deploy to Railway

1. **Go to Railway**
   - Visit [railway.app](https://railway.app)
   - Click "Login" and sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Empty Project"

3. **Add Service**
   - Click "+ New"
   - Select "Empty Service"
   - Name it "voice-agent"

4. **Deploy Code**
   - Click on the service
   - Go to "Settings" tab
   - Under "Source", click "Connect Repo" or "Deploy from GitHub"
   - If you don't have a GitHub repo:
     - Click "Deploy from GitHub" → "Deploy without a Git repository"
     - Upload this entire `agent-worker-deploy/` folder as a zip

5. **Add Environment Variables**
   - Go to "Variables" tab
   - Click "Add Variable" for each:
     - `LIVEKIT_URL`: Your LiveKit WebSocket URL
     - `LIVEKIT_API_KEY`: Your LiveKit API key
     - `LIVEKIT_API_SECRET`: Your LiveKit API secret
     - `XAI_API_KEY`: Your xAI API key

6. **Deploy**
   - Railway will automatically detect `package.json` and `Procfile`
   - It will run `npm install` and then `npm start`
   - Wait for deployment to complete (usually 1-2 minutes)

### Step 3: Verify Deployment

1. **Check Logs**
   - Go to "Deployments" tab
   - Click on the latest deployment
   - View logs - you should see:
     ```
     [Agent Worker] Starting Pater Familias agent worker...
     [Agent Worker] Connecting to: wss://your-project.livekit.cloud
     registered worker
     ```
   - If you see the CLI help menu instead, the deployment failed - contact support

2. **Test Voice Conversation**
   - Go to your Eternal Family Office website
   - Navigate to Dashboard
   - Click "Connect" in the Voice Chat section
   - Speak into your microphone
   - You should hear Pater Familias respond

### Step 4: Monitor

- Railway provides automatic logging and monitoring
- View logs anytime in the "Deployments" tab
- The agent worker runs 24/7 automatically
- Railway free tier includes 500 hours/month (enough for continuous operation)

## Troubleshooting

### Agent Not Connecting

**Check logs for:**
- "registered worker" - means agent connected successfully
- "[Agent] Job received" - means agent is handling a conversation

**If you see the CLI help menu:**
This means the worker is using the wrong startup pattern. This should be fixed in the latest version.

**If you don't see "registered worker":**
1. Verify all environment variables are set correctly
2. Check LiveKit credentials are valid (test in LiveKit dashboard)
3. Ensure xAI API key is active (test in xAI console)
4. Check Railway logs for specific error messages

### Agent Crashes

**Common causes:**
- Invalid xAI API key
- Invalid LiveKit credentials
- Network connectivity issues

**Solution:**
- Check Railway logs for error messages
- Verify environment variables
- Redeploy if needed

### No Voice Response

**If agent connects but doesn't respond:**
1. Check debug panel in web UI shows "Agent Joined: YES"
2. Verify microphone is enabled
3. Check audio levels in visualizer
4. Ensure xAI API key has sufficient credits

## Alternative Deployment Options

### Render.com

1. Go to [render.com](https://render.com)
2. Create "New Web Service"
3. Connect this repository
4. Add environment variables
5. Deploy

### Heroku

1. Go to [heroku.com](https://heroku.com)
2. Create new app
3. Connect GitHub repository
4. Add environment variables in Settings → Config Vars
5. Deploy from GitHub

## Cost Estimates

- **Railway**: Free tier (500 hours/month), then $5/month for continuous operation
- **Render**: Free tier available, then $7/month
- **Heroku**: $7/month (no free tier)

## Support

For issues or questions:
- Check Railway logs first
- Verify environment variables
- Test LiveKit connection separately
- Contact support at your deployment platform

---

**Ready to deploy!** Follow the steps above and your voice agent will be live in minutes.
