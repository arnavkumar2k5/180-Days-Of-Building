import { ai } from "../config/gemini.js";

export const summarizeText = async (text: string): Promise<string> => {
  const model = process.env.GEMINI_MODEL;

  if (!model) throw new Error("Gemini model is not configured");

  const response = await ai.models.generateContent({
    model,

    contents: `
      You are an expert text summarization assistant.

      Summarize the following text.

      Instructions:
      - Keep all important information.
      - Remove unnecessary details.
      - Use simple and clear language.
      - Maintain the original meaning.
      - Do not add information that is not present.
      - Keep the summary concise.

      Text to summarize:
        ${text}
        `,
  });

  const summary = response.text;

  if(!summary) throw new Error("Failed to generate summary");

  return summary;
};
