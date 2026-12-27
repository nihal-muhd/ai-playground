import "dotenv/config";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

async function main() {
  const start = Date.now();

  const result = await generateText({
    model: google(process.env.MODEL!),
    system:
      "You are a helpful support assistant. Reply in at most 2 sentences.",
    prompt: "What is the difference between a refund and a return?",
    temperature: 0,
    maxOutputTokens: 10,
  });

  console.log("Answer:", result.text);
  console.log("Usage:", result.usage);
  console.log("Finish reason:", result.finishReason);
  console.log("Time:", Date.now() - start, "ms");
  console.log("Raw usage:", JSON.stringify(result.usage.raw, null, 2));
}

main().catch(console.error);
