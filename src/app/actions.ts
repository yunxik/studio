"use server";

import { runFlow } from '@genkit-ai/next/client';
import { chat } from '@/ai/flows/chat';

export async function getAiChatResponse(userMessage: string) {
    return runFlow(chat, userMessage);
}
