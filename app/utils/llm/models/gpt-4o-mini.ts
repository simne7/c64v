import { ChatOpenAI } from "@langchain/openai";

export const gpt4oMini = new ChatOpenAI({
  model: "gpt-4o-mini", // cheap and fast
  temperature: 0,
});
