
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Role } from "../types";

// Fix: Use Vite environment variables in frontend
const ai = new GoogleGenAI({ apiKey: (import.meta as any).env?.VITE_GEMINI_API_KEY });

export const chatWithGeminiStream = async (
  history: Message[],
  onChunk: (text: string) => void
) => {
  try {
    // Check if API key is configured
    if (!(import.meta as any).env?.VITE_GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured. Please set VITE_GEMINI_API_KEY in your environment variables.');
    }

    const model = 'gemini-1.5-flash-latest';

    // Prepare history in the format Gemini expects
    // Note: Gemini expects 'user' and 'model' (for assistant) roles
    const geminiHistory = history.map(msg => ({
      role: msg.role === Role.USER ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // The last message is the new prompt
    const lastMsg = geminiHistory.pop();
    if (!lastMsg) return;

    const chat = ai.chats.create({
      model: model,
      history: geminiHistory,
    });

    const result = await chat.sendMessageStream({ message: lastMsg.parts[0].text });

    for await (const chunk of result) {
      // Fix: Accessing .text property directly as per GenerateContentResponse guidelines
      const text = (chunk as GenerateContentResponse).text;
      if (text) {
        onChunk(text);
      }
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);

    let errorMessage = "\n\n**系统提示：连接失败**\n";
    if (error.message?.includes('API key')) {
      errorMessage += "原因：Gemini API 密钥未配置\n请联系管理员配置 API 密钥。";
    } else if (error.message?.includes('quota')) {
      errorMessage += "原因：API 使用额度已用完\n建议稍后再试或升级会员。";
    } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
      errorMessage += "原因：网络连接错误\n请检查网络连接后重试。";
    } else {
      errorMessage += `原因：${error.message || '未知错误'}\n请稍后重试或联系技术支持。`;
    }

    onChunk(errorMessage);
  }
};
