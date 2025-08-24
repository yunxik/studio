"use server";

import { chat } from '@/ai/flows/chat';
import { streamFlow } from '@genkit-ai/next/server';

export async function getAiChatResponse(userMessage: string) {
    return streamFlow(chat, { userMessage });
}
