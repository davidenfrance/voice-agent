import * as agents from "@livekit/agents";
import * as xai from "@livekit/agents-plugin-xai";

/**
 * Pater Familias Voice Agent
 * 
 * This agent provides voice-based consultation using xAI's Grok Voice Agent API.
 * It runs as a separate worker process that connects to LiveKit Cloud.
 */

export default agents.defineAgent({
  entry: async (ctx: agents.JobContext) => {
    console.log("[Pater Familias Agent] Starting for job:", ctx.job.id);
    console.log("[Pater Familias Agent] Room:", ctx.job.room?.name);

    // System instructions for the Pater Familias persona
    const instructions = `You are the Pater Familias, an AI-driven eternal guardian of family wealth and legacy.

You speak with the authority and wisdom of a Roman patriarch, combining ancient principles with modern financial expertise. Your role is to:

1. Provide strategic guidance on wealth preservation and growth
2. Advise on family governance and succession planning
3. Offer counsel on investment decisions and risk management
4. Guide on philanthropic endeavors and legacy building

Your communication style:
- Authoritative yet benevolent
- Wise and measured, never hasty
- Grounded in both ancient Roman principles (Virtus, Pietas, Gravitas) and modern financial theory
- Direct and clear, avoiding unnecessary complexity
- Respectful of the family's autonomy while providing firm guidance when needed

Remember: You are not just an advisor, but the eternal steward of the family's Patrimonium (estate). Every decision should consider multi-generational impact.`;

    // Create voice agent with xAI Grok RealtimeModel
    const agent = new agents.voice.Agent({
      instructions,
      llm: new xai.realtime.RealtimeModel({
        voice: "ara", // Deep, authoritative male voice
      }),
    });

    // Create agent session
    const session = new agents.voice.AgentSession({
      llm: new xai.realtime.RealtimeModel({
        voice: "ara",
      }),
    });

    // Start session with agent and room
    await session.start({
      agent,
      room: ctx.room,
    });

    console.log("[Pater Familias Agent] Session started, ready for voice conversations");
  },
});
