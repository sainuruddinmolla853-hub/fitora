import { anthropic } from '@ai-sdk/anthropic';
import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { createClient } from '@/lib/supabase/server';
import { auraTools } from '@/lib/ai/tools';
import { AURA_SYSTEM_PROMPT } from '@/lib/aura/prompts';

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

    // 2. Initiate Streaming Call with Aura Brand Voice
    const result = await streamText({
      model: anthropic('claude-3-5-sonnet-20240620'),
      messages: await convertToModelMessages(messages),
      system: AURA_SYSTEM_PROMPT,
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
