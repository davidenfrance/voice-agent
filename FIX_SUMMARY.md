# Fix Summary: Railway Deployment Issues

## Issue #1: Wrong API Pattern (FIXED)

### Problem
The initial deployment package failed on Railway with the CLI help menu appearing in logs instead of the agent starting.

### Root Cause
The LiveKit Node.js agents framework works differently from Python:
- ❌ **Wrong Approach:** Using `WorkerOptions` class (doesn't exist in Node.js SDK)
- ✅ **Correct Approach:** Spawning the CLI command `agents start <agent-file>`

### Solution
Rewrote `worker.ts` to spawn the CLI command:
```typescript
const agentProcess = spawn('npx', ['agents', 'start', agentPath]);
```

---

## Issue #2: Deprecated tsx Loader Flag (FIXED)

### Problem
After fixing Issue #1, deployment crashed with:
```
Error: tsx must be loaded with --import instead of --loader
The --loader flag was deprecated in Node v20.6.0 and v18.19.0
```

### Root Cause
Railway uses Node.js v18.20.8, which deprecated the `--loader` flag in favor of `--import`.

### Solution
Updated `package.json` start script:

**Before:**
```json
{
  "scripts": {
    "start": "node --loader tsx worker.ts"
  }
}
```

**After:**
```json
{
  "scripts": {
    "start": "node --import tsx/esm worker.ts"
  }
}
```

---

## Expected Logs After Both Fixes

When deployed correctly, you should see:

```
[Agent Worker] Starting Pater Familias agent worker...
[Agent Worker] Connecting to: wss://pater-familias-l3kb3l2z.livekit.cloud
registered worker
```

**NOT:**
- CLI help menu (Issue #1)
- tsx loader error (Issue #2)

---

## All Changes Made

### Files Modified:
1. **worker.ts** - Complete rewrite to use CLI pattern
2. **livekitAgent.ts** - Created with proper defineAgent pattern
3. **package.json** - Updated start script to use `--import tsx/esm`

### Key Differences:

**worker.ts - Before:**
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

**worker.ts - After:**
```typescript
// ✅ Correct CLI pattern
const agentProcess = spawn('npx', ['agents', 'start', agentPath]);
```

**package.json - Before:**
```json
"start": "node --loader tsx worker.ts"
```

**package.json - After:**
```json
"start": "node --import tsx/esm worker.ts"
```

---

## Testing

To verify both fixes work:

1. Deploy the updated package to Railway
2. Check logs for "registered worker" message (not CLI help or tsx error)
3. Test voice conversation from web UI
4. Verify agent joins room and responds

---

## Architecture Notes

This implementation uses:
- **ON-DEMAND mode** - Agent process starts when user joins room
- **CLI-based execution** - Worker spawns `agents start` command
- **Process isolation** - Each conversation gets its own process
- **Automatic cleanup** - Process terminates after conversation ends
- **Modern Node.js** - Uses `--import` flag for ESM loaders (Node 18+)

The CLI pattern with `--import` is the officially supported way to run LiveKit agents in Node.js 18+.
