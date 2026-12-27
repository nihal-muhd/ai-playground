import "dotenv/config";
import { generateText, stepCountIs, tool } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";

const getWeather = tool({
  description: "Get the current weather for a city",
  inputSchema: z.object({
    city: z.string().describe("City name, e.g. Kochi"),
  }),
  execute: async ({ city }) => {
    console.log(`>>> getWeather was called with city = ${city}`);
    // fake data: a real app would call a weather API here
    return { city, tempC: 31, condition: "humid, partly cloudy" };
  },
});

async function main() {
  const result = await generateText({
    model: google(process.env.MODEL!),
    tools: { getWeather },
    stopWhen: stepCountIs(2),
    prompt: "What's the weather like right now?",
    temperature: 0,
  });

  console.log("Text:", JSON.stringify(result.text));
  console.log("Finish reason:", result.finishReason);
  console.log("Tool calls:", JSON.stringify(result.toolCalls, null, 2));
  console.log("Tool results:", JSON.stringify(result.toolResults, null, 2));
}

main().catch(console.error);
