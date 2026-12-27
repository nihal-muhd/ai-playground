import "dotenv/config";
import { streamText } from "ai";
import { google } from "@ai-sdk/google";

async function main() {
  const start = Date.now();
  let firstTokenAt: number | null = null;

  const result = streamText({
    model: google(process.env.MODEL!),
    system: "You are a helpful support assistant.",
    prompt:
      "Explain the difference between a refund and a return in 5 short points.",
    temperature: 0.2,
  });

  for await (const chunk of result.textStream) {
    if (firstTokenAt === null) firstTokenAt = Date.now();
    process.stdout.write(chunk);
  }

  console.log("\n\nTime to first token:", firstTokenAt! - start, "ms");
  console.log("Total time:", Date.now() - start, "ms");
  console.log("Usage:", await result.usage);
}

main().catch(console.error);
