
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY! });
  }

  async askTutor(subject: string, chapter: string, question: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a professional tutor for ${subject}. 
                   The student is studying the chapter: ${chapter}.
                   Answer their question clearly, providing step-by-step explanations:
                   
                   Question: ${question}`,
        config: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
        }
      });
      return response.text;
    } catch (error) {
      console.error('Error asking Gemini:', error);
      return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again in a moment.";
    }
  }

  async generateSummary(text: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize the following study notes in bullet points for quick revision:
                   
                   ${text}`,
        config: {
          temperature: 0.5,
        }
      });
      return response.text;
    } catch (error) {
      console.error('Error generating summary:', error);
      return "Unable to generate summary at this time.";
    }
  }
}

export const geminiService = new GeminiService();
