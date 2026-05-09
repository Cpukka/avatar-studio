import Anthropic from "@anthropic-ai/sdk";

// This runs server-side only — API key is never exposed to the browser
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});
