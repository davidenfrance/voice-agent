# Fix Summary: Railway Deployment Issue

## Problem

The initial deployment package failed on Railway with the CLI help menu appearing in logs instead of the agent starting. This indicated the worker was trying to use a programmatic API that doesn't exist in the LiveKit Node.js agents framework.

## Root Cause

The LiveKit Node.js agents framework works differently from Python:

- ❌ **Wrong Approach:** Using `WorkerOptions` class (doesn't exist in Node.js SDK)
- ✅ **Correct Approach:** Spawning the CLI command `agents start <agent-file>`

The initial `worker.ts` was trying to instantiate a `WorkerOptions` object and call methods on it, but this API pattern only exists in the Python SDK.

## Solution

### 1. Rewrote `worker.ts`

Changed from programmatic API to CLI command pattern:

```typescript
// Spawn the LiveKit agents CLI command
const agentProcess = spawn(
  'npx',
  [
    'agents',
    'start',
    agentPath,
    '--log-level', 'info'
  ],
  {
    stdio: 'inherit',
    env: { ...process.env }
  }
);
```

This is the official pattern documented in LiveKit's Node.js agents framework.

### 2. Created `livekitAgent.ts`

Proper agent definition using `defineAgent()`:

```typescript
export default defineAgent({
  entry: async (ctx: JobContext) => {
    const session = new voice.AgentSession({
      llm: new xai.realtime.RealtimeModel({
        voice: 'ara',
      }),
    });
    
    await session.start({
      room: ctx.room,
      agent: new voice.Agent({ instructions: "..." }),
    });
  },
});
```

### 3. Updated `package.json`

Changed start script to use Node.js loader:

```json
{
  "scripts": {
    "start": "node --loader tsx worker.ts"
  }
}
```

## What Changed

### Files Modified:
1. **worker.ts** - Complete rewrite to use CLI pattern
2. **livekitAgent.ts** - Created with proper defineAgent pattern
3. **package.json** - Updated start script
4. **DEPLOY.md** - Added troubleshooting for CLI help menu issue

### Key Differences:

**Before:**
```typescript
// ❌ This doesn't exist in Node.js SDK
const worker = new WorkerOptions({
  agent: agentPath,
  url: process.env.LIVEKIT_URL,
  apiKey: process.env.LIVEKIT_API_KEY,
  apiSecret: process.env.LIVEKIT_API_SECRET,
});
await worker.run();
```

**After:**
```typescript
// ✅ Correct CLI pattern
const agentProcess = spawn('npx', ['agents', 'start', agentPath]);
```

## Expected Logs After Fix

When deployed correctly, you should see:

```
[Agent Worker] Starting Pater Familias agent worker...
[Agent Worker] Connecting to: wss://pater-familias-l3kb3l2z.livekit.cloud
registered worker
```

**NOT:**
```
Usage: agents [options] [command]
LiveKit Agents CLI
...
```

## Testing

To verify the fix works:

1. Deploy the updated package to Railway
2. Check logs for "registered worker" message
3. Test voice conversation from web UI
4. Verify agent joins room and responds

## Architecture Notes

This implementation uses:
- **ON-DEMAND mode** - Agent process starts when user joins room
- **CLI-based execution** - Worker spawns `agents start` command
- **Process isolation** - Each conversation gets its own process
- **Automatic cleanup** - Process terminates after conversation ends

The CLI pattern is the officially supported way to run LiveKit agents in Node.js.
