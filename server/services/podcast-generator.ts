import { generatePodcastAIResponse } from "./ai-models";
import { generateTTS } from "./tts-service";
import type { AIModel } from "@shared/schema";

export interface PodcastGenerationOptions {
  selectedText: string;
  instructionType: "default" | "custom";
  customInstructions?: string;
  model: AIModel;
  generateAudio?: boolean;
  voice?: string;
}

export async function generatePodcastScript(options: PodcastGenerationOptions): Promise<{ script: string; audioUrl?: string }> {
  const { selectedText, instructionType, customInstructions, model, generateAudio, voice } = options;

  let systemPrompt = "";
  let userPrompt = "";

  if (instructionType === "default") {
    systemPrompt = `You are an expert podcast creator who creates engaging, conversational audio content. Create a podcast script that flows naturally as spoken content.

CRITICAL REQUIREMENTS FOR COMPLETE SCRIPTS:
- Write COMPLETE podcast scripts that end with proper conclusions
- Always finish thoughts and sentences completely - never cut off mid-sentence
- End with a clear wrap-up, closing statement, or call to action
- Aim for 1200-1800 words for a complete podcast episode
- Include both an introduction and conclusion

IMPORTANT FORMATTING RULES:
- Write in a conversational, spoken style as if for audio
- Use natural speech patterns and transitions
- No markdown formatting, headers, or bullet points
- Write as continuous flowing text with natural paragraph breaks
- Include verbal transitions like "Now, let's talk about..." or "Moving on to..."
- Make it sound like a real person speaking, not reading from notes

Your podcast should cover these four key areas in a natural, flowing conversation:

1. SUMMARY AND ANALYSIS: Provide a clear overview of the main ideas and analyze their significance
2. DISCUSSION OF STRENGTHS: Highlight what works well, what's compelling, or what's particularly insightful
3. DISCUSSION OF POTENTIAL CHALLENGES: Address what readers might find difficult, controversial, or problematic
4. REPRESENTATIVE QUOTATIONS: Weave in key quotes naturally within the discussion, not as a separate section

Create an engaging, complete podcast script that covers all these elements and ends with a thoughtful conclusion.`;

    userPrompt = `Create a podcast script analyzing this text: "${selectedText}"`;
  } else {
    systemPrompt = `You are an expert podcast creator who creates engaging, conversational audio content. Create a podcast script based on the user's specific instructions.

CRITICAL REQUIREMENTS FOR COMPLETE SCRIPTS:
- Write COMPLETE podcast scripts that end with proper conclusions
- Always finish thoughts and sentences completely - never cut off mid-sentence
- End with a clear wrap-up, closing statement, or call to action
- Aim for 1200-1800 words for a complete podcast episode
- Include both an introduction and conclusion

IMPORTANT FORMATTING RULES:
- Write in a conversational, spoken style as if for audio
- Use natural speech patterns and transitions
- No markdown formatting, headers, or bullet points
- Write as continuous flowing text with natural paragraph breaks
- Include verbal transitions like "Now, let's talk about..." or "Moving on to..."
- Make it sound like a real person speaking, not reading from notes

Follow the user's instructions while maintaining a natural podcast format and ensuring complete scripts.`;

    userPrompt = `Create a podcast script for this text: "${selectedText}"

User instructions: ${customInstructions}`;
  }

  try {
    // Create podcast-specific prompt that includes system instructions
    const podcastPrompt = `PODCAST CREATION TASK:

${systemPrompt}

USER REQUEST:
${userPrompt}

Generate a podcast script following the formatting rules above.`;

    const script = await generatePodcastAIResponse(model, podcastPrompt, systemPrompt);
    
    // If audio generation is requested, create TTS
    let audioUrl: string | undefined;
    if (generateAudio) {
      try {
        audioUrl = await generateTTS({
          text: script,
          voice: voice || "alloy"
        });
      } catch (ttsError) {
        console.error("TTS generation failed:", ttsError);
        // Don't fail the entire request if TTS fails
        throw new Error(`Audio generation failed: ${ttsError instanceof Error ? ttsError.message : "Unknown TTS error"}`);
      }
    }
    
    return { script, audioUrl };
  } catch (error) {
    console.error("Error generating podcast script:", error);
    throw new Error(`Failed to generate podcast script: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}