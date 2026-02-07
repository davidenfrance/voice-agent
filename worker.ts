#!/usr/bin/env node
/**
 * Pater Familias Voice Agent Worker
 * 
 * This worker connects to LiveKit Cloud and handles voice conversations
 * using xAI Grok Voice Agent API (RealtimeModel).
 * 
 * The LiveKit Node.js agents framework uses a CLI-based pattern:
 * - Agent logic is defined in a separate file (livekitAgent.ts)
 * - The worker spawns the CLI command: `agents start livekitAgent.ts`
 * - Environment variables provide credentials
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Validate required environment variables
const requiredEnvVars = [
  'LIVEKIT_URL',
  'LIVEKIT_API_KEY',
  'LIVEKIT_API_SECRET',
  'XAI_API_KEY'
];

const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
if (missingVars.length > 0) {
  console.error('[Agent Worker] ERROR: Missing required environment variables:');
  missingVars.forEach(varName => console.error(`  - ${varName}`));
  console.error('\nPlease set these variables in Railway dashboard or .env file');
  process.exit(1);
}

console.log('[Agent Worker] Starting Pater Familias agent worker...');
console.log(`[Agent Worker] Connecting to: ${process.env.LIVEKIT_URL}`);

// Path to the agent definition file
const agentPath = path.join(__dirname, 'livekitAgent.ts');

// Spawn the LiveKit agents CLI command
// This is the correct pattern for Node.js agents framework
const agentProcess = spawn(
  'npx',
  [
    'agents',
    'start',
    agentPath,
    '--log-level', 'info'
  ],
  {
    stdio: 'inherit', // Forward all output to parent process
    env: {
      ...process.env,
      // Ensure environment variables are passed through
      LIVEKIT_URL: process.env.LIVEKIT_URL,
      LIVEKIT_API_KEY: process.env.LIVEKIT_API_KEY,
      LIVEKIT_API_SECRET: process.env.LIVEKIT_API_SECRET,
      XAI_API_KEY: process.env.XAI_API_KEY,
    }
  }
);

// Handle process termination
agentProcess.on('exit', (code, signal) => {
  if (code !== null) {
    console.log(`[Agent Worker] Process exited with code ${code}`);
    process.exit(code);
  } else if (signal !== null) {
    console.log(`[Agent Worker] Process killed with signal ${signal}`);
    process.exit(1);
  }
});

// Handle errors
agentProcess.on('error', (error) => {
  console.error('[Agent Worker] Failed to start agent process:', error);
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('[Agent Worker] Received SIGINT, shutting down...');
  agentProcess.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('[Agent Worker] Received SIGTERM, shutting down...');
  agentProcess.kill('SIGTERM');
});
