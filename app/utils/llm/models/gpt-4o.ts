import { ChatOpenAI } from "@langchain/openai";

export const gpt4o = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0,
});
