#!/usr/bin/env node
/**
 * LiveKit Agent Worker
 * 
 * This is the entry point for the voice agent worker that connects to LiveKit Cloud.
 * It should be deployed separately to a cloud service (Railway, Render, Heroku, etc.)
 * 
 * Environment variables required:
 * - LIVEKIT_URL: LiveKit server URL (e.g., wss://your-project.livekit.cloud)
 * - LIVEKIT_API_KEY: LiveKit API key
 * - LIVEKIT_API_SECRET: LiveKit API secret
 * - XAI_API_KEY: xAI API key for Grok Voice Agent
 */

import * as agents from "@livekit/agents";
import { fileURLToPath } from "url";
import path from "path";

// Get environment variables
const LIVEKIT_URL = process.env.LIVEKIT_URL;
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
const XAI_API_KEY = process.env.XAI_API_KEY;

// Validate required environment variables
if (!LIVEKIT_URL || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !XAI_API_KEY) {
  console.error("[Agent Worker] Missing required environment variables:");
  if (!LIVEKIT_URL) console.error("  - LIVEKIT_URL");
  if (!LIVEKIT_API_KEY) console.error("  - LIVEKIT_API_KEY");
  if (!LIVEKIT_API_SECRET) console.error("  - LIVEKIT_API_SECRET");
  if (!XAI_API_KEY) console.error("  - XAI_API_KEY");
  process.exit(1);
}

console.log("[Agent Worker] Starting Pater Familias agent worker...");
console.log("[Agent Worker] Connecting to:", LIVEKIT_URL);

// Get the agent file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const agentPath = path.join(__dirname, "livekitAgent.js"); // .js because it will be compiled

// Run the agent worker
agents.cli.runApp(
  new agents.ServerOptions({
    agent: agentPath,
    wsURL: LIVEKIT_URL,
    apiKey: LIVEKIT_API_KEY,
    apiSecret: LIVEKIT_API_SECRET,
  })
);

console.log("[Agent Worker] Agent worker initialized and ready for connections");
