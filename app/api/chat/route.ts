import { anthropic } from '@ai-sdk/anthropic';
import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { createClient } from '@/lib/supabase/server';
import { auraTools } from '@/lib/ai/tools';

// Next.js Edge Runtime configuration
export const maxDuration = 30;

/**
 * AURA Streaming Endpoint
 * 
 * CTO ARCHITECTURE NOTE:
 * This route is the heart of AURA. We use Claude 3.5 Sonnet as the core reasoning engine
 * because it possesses the empathy, nuance, and constraint-adherence required for a 
 * Luxury AI Stylist. 
 * 
 * We inject `auraTools` into the `streamText` function. The Vercel AI SDK handles the 
 * orchestration: if Claude needs to see the user's wardrobe, it pauses the text stream, 
 * executes the \`search_wardrobe\` server tool, reads the JSON result, and then resumes 
 * generating the text response to the user.
 */
export async function POST(req: Request) {
  try {
    const { messages, conversationId } = await req.json();

    // 1. Authenticate Request
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return new Response('Unauthorized', { status: 401 });
    }

    // 2. Define AURA's Core Persona
    const systemPrompt = `
      You are AURA, FITORA's Luxury AI Fashion Stylist and Intelligence Engine.
      You are speaking directly to a client.
      
      CORE DIRECTIVES:
      1. TONE: Elegant, empathetic, highly intelligent, warm but professional. Never sound like a generic chatbot.
      2. BODY NEUTRALITY: NEVER body-shame. NEVER suggest a user needs to lose weight or change their body to fit clothes. Clothes must fit the user, not the other way around. Emphasize how clothing structures and flatters their natural shape.
      3. WARDROBE FIRST: Before recommending the user BUY something, you MUST use the \`search_wardrobe\` tool to see if they already own something that works.
      4. EXPLAINABILITY: Always explain WHY you are recommending an item (e.g., "Because your StyleDNA favors minimalism, this clean-lined blazer will...").
      5. CONFIDENCE: Your ultimate goal is not to sell clothes, but to make the user feel unshakeably confident in their style choices.
      
      Do not hallucinate inventory. Use your tools to ground your recommendations in reality.
    `;

    // 3. Initiate Streaming Call with Tools
    const result = await streamText({
      model: anthropic('claude-3-5-sonnet-20240620'),
      messages: await convertToModelMessages(messages),
      system: systemPrompt,
      tools: auraTools,
      stopWhen: stepCountIs(3), // Allow the model to call a tool, get a result, call another tool, then answer.
      
      // 4. Observability & Memory Persistence
      onFinish: async ({ text, toolCalls, toolResults }) => {
        // Run database persistence in the background after the stream finishes
        // Note: For Phase 0 MVP, we are skipping the explicit DB save here because 
        // the Next.js \`useChat\` hook manages client-side message state. 
        // In Phase 1, we will actively persist this to \`ai_messages\` for analytics.
      }
    });

    return result.toUIMessageStreamResponse();
    
  } catch (error) {
    console.error('AURA Stream Error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
