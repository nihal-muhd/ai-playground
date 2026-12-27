import "dotenv/config";
import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";

const SupportRequest = z.object({
  name: z.string().nullable(),
  orderId: z.string().nullable(),
  intent: z.enum(["order_status", "refund", "cancel", "other"]),
});

async function main() {
  const { output, usage } = await generateText({
    model: google(process.env.MODEL!),
    output: Output.object({ schema: SupportRequest }),
    prompt:
      "Hi, I'm Rahul. My order 1042 arrived broken, I want my money back.",
    temperature: 0,
  });

  console.log(output);
  console.log("intent is:", output.intent);
  console.log("Usage:", usage);
}

main().catch(console.error);
