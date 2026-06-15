import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YOUR_API_KEY_HERE");

export const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});