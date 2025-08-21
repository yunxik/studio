"use server";

import { chat } from '@/ai/flows/chat';

export async function getAiChatResponse(userMessage: string) {
    return chat(userMessage);
}
