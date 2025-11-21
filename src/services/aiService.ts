import { GoogleGenerativeAI } from "@google/generative-ai";
import { type Subtask } from "../db/db";

export async function breakDownTask(
  apiKey: string, 
  userContext: string, 
  taskTitle: string, 
  taskDescription: string
): Promise<Omit<Subtask, 'id' | 'isCompleted'>[]> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are an expert project manager. 
    Your goal is to break down a task into small, manageable subtasks.
    Each subtask must be executable in 15 minutes or less.
    
    User Context: ${userContext}
    
    Task Title: ${taskTitle}
    Task Description: ${taskDescription}
    
    Return a JSON array of objects with the following structure:
    [
      {
        "title": "Subtask title",
        "estimatedTime": "15m"
      }
    ]
    Do not include any markdown formatting or code blocks. Just the raw JSON array.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  try {
    // Clean up potential markdown code blocks if the model outputs them despite instructions
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("Failed to parse AI response");
  }
}
