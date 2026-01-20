
import { GoogleGenAI, Type } from "@google/genai";
import { Email, FolderType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async generateIncomingEmails(): Promise<Email[]> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate 5 realistic, diverse incoming emails for a professional user's inbox. Each email should have a sender name, subject, body, and inferred status (spam, inbox, etc.). Use realistic business and personal contexts.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              sender: { type: Type.STRING },
              subject: { type: Type.STRING },
              body: { type: Type.STRING },
              folder: { type: Type.STRING, description: "Must be 'inbox' or 'spam'" },
            },
            required: ["sender", "subject", "body", "folder"],
          },
        },
      },
    });

    const data = JSON.parse(response.text || "[]");
    return data.map((item: any, idx: number) => ({
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      recipient: "user@crypto.com",
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 100000000)).toISOString(),
      read: false,
      starred: false,
      avatarColor: ['bg-blue-500', 'bg-green-500', 'bg-indigo-500', 'bg-purple-500', 'bg-red-500'][idx % 5],
    })) as Email[];
  },

  async summarizeEmail(email: Email): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize this email in one short, punchy sentence: 
      From: ${email.sender}
      Subject: ${email.subject}
      Body: ${email.body}`,
    });
    return response.text || "Could not generate summary.";
  },

  async draftReply(originalEmail: Email, tone: string): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a professional ${tone} reply to this email:
      From: ${originalEmail.sender}
      Subject: ${originalEmail.subject}
      Body: ${originalEmail.body}
      ---
      Just provide the email body.`,
    });
    return response.text || "Draft failed.";
  }
};
