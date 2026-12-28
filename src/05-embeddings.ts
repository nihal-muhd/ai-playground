import "dotenv/config";
import { embed, embedMany, cosineSimilarity } from "ai";
import { google } from "@ai-sdk/google";

const model = google.embeddingModel("gemini-embedding-001");

const sentences = [
  "Where is my order?",
  "Has my parcel shipped yet?",
  "I want my money back for a broken item.",
  "How do I return a product?",
  "Can I cancel my order?",
  "What are your opening hours?",
  "Do you deliver to Kochi?",
  "My payment failed but money was deducted.",
  "Do you sell blue running shoes?",
  "How do I change my delivery address?",
];

async function main() {
  // 1. Embed all 10 sentences
  const { embeddings, usage } = await embedMany({ model, values: sentences });

  console.log("Number of embeddings:", embeddings.length);
  console.log("Numbers in each embedding:", embeddings[0].length);
  console.log("First 5 numbers of sentence 1:", embeddings[0].slice(0, 5));
  console.log("Usage:", usage);

  // 2. Embed the question
  const question = "എന്റെ പാക്കേജ് എപ്പോൾ എത്തും?";
  const { embedding: q } = await embed({ model, value: question });

  // 3. Compare the question with every sentence and rank
  const ranked = sentences
    .map((text, i) => ({ text, score: cosineSimilarity(q, embeddings[i]) }))
    .sort((a, b) => b.score - a.score);

  console.log(`\nQuestion: "${question}"`);
  console.table(
    ranked.map((r) => ({ score: r.score.toFixed(3), sentence: r.text })),
  );
}

main().catch(console.error);
