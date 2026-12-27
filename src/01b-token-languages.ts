import "dotenv/config";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const messages = [
  {
    lang: "English",
    text: "Where is my order? It was supposed to arrive yesterday.",
  },
  { lang: "Malayalam", text: "എന്റെ ഓർഡർ എവിടെ? ഇന്നലെ എത്തേണ്ടതായിരുന്നു." },
  { lang: "Arabic", text: "أين طلبي؟ كان من المفترض أن يصل أمس." },
];

async function main() {
  const results: { lang: string; input: number; output: number; ms: number }[] =
    [];

  for (const m of messages) {
    const start = Date.now();

    const result = await generateText({
      model: google(process.env.MODEL!),
      system:
        "You are a support assistant. Reply in the SAME language as the customer, in one short sentence.",
      prompt: m.text,
      temperature: 0,
    });

    const ms = Date.now() - start;
    console.log(`\n=== ${m.lang} ===`);
    console.log("Reply:", result.text);

    results.push({
      lang: m.lang,
      input: result.usage.inputTokens ?? 0,
      output: result.usage.outputTokens ?? 0,
      ms,
    });
  }

  const en = results[0];
  console.log("\n=== Summary (compared with English) ===");
  console.table(
    results.map((r) => ({
      language: r.lang,
      inputTokens: r.input,
      outputTokens: r.output,
      "output vs English": (r.output / en.output).toFixed(1) + "x",
      timeMs: r.ms,
    })),
  );
}

main().catch(console.error);
