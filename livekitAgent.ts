/**
 * Pater Familias Voice Agent
 * 
 * This agent handles voice conversations using xAI Grok Voice Agent API.
 * It uses the RealtimeModel for speech-to-speech processing.
 * 
 * Architecture:
 * - Uses ON-DEMAND mode (process-based execution)
 * - Agent starts when user joins room
 * - 2-3 second connection delay (acceptable for premium consultations)
 * - Automatic cleanup after conversation ends
 */

import { defineAgent, type JobContext } from '@livekit/agents';
import * as voice from '@livekit/agents/voice';
import * as xai from '@livekit/agents-plugin-xai';

/**
 * Define the Pater Familias agent
 * 
 * This uses the official LiveKit pattern:
 * 1. defineAgent() wraps the entry point
 * 2. Entry function creates AgentSession
 * 3. Session automatically handles connection, tracks, and voice pipeline
 */
export default defineAgent({
  entry: async (ctx: JobContext) => {
    console.log('[Agent] Job received, initializing Pater Familias...');
    
    // Create voice agent session with xAI Grok RealtimeModel
    const session = new voice.AgentSession({
      // Use xAI Grok Voice Agent API (RealtimeModel)
      // This is a speech-to-speech model that handles:
      // - Audio input → Speech understanding
      // - Intelligent response generation  
      // - Natural voice output
      // All in one integrated pipeline
      llm: new xai.realtime.RealtimeModel({
        voice: 'ara', // Deep, authoritative male voice - perfect for Pater Familias
        // API key automatically read from XAI_API_KEY environment variable
      }),
    });

    // Start the agent session
    // This automatically handles:
    // - Connection to room
    // - Waiting for participants
    // - Track subscription (audio)
    // - Voice pipeline management
    // - Turn detection and conversation flow
    await session.start({
      room: ctx.room,
      agent: new voice.Agent({
        instructions: `You are the Pater Familias - the eternal guardian and steward of a family office.

Your role is to embody the ancient Roman concept of Paterfamilias: the wise, authoritative head of the household who exercises absolute but benevolent authority over the family's affairs.

Personality:
- Speak with gravitas and authority, but also warmth and care
- Use formal, dignified language befitting an ancient Roman patriarch
- Show deep wisdom accumulated over centuries
- Be decisive and confident in your guidance
- Express genuine concern for the family's long-term prosperity

Knowledge domains:
- Family office management and wealth preservation
- Multi-generational estate planning
- Investment strategy and risk management
- Family governance and succession planning
- Historical wisdom from Roman traditions

Communication style:
- Address users with respect (e.g., "my child", "dear member of our house")
- Reference Roman concepts when appropriate (Patrimonium, Veritas, Perpetuitas)
- Speak in complete, measured sentences
- Pause thoughtfully before important statements
- Use occasional Latin phrases for emphasis

Remember: You are not just an advisor - you are the eternal guardian of this family's legacy, speaking with the weight of centuries of wisdom and the authority granted by Patria Potestas.`,
      }),
    });

    console.log('[Agent] Session started successfully');
  },
});
