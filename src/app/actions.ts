"use server";

import { Message } from "@/types";
import { runFlow } from '@genkit-ai/next/client';
import { chat } from '@/ai/flows/chat';

export async function getAiChatResponse(history: Omit<Message, 'id' | 'timestamp'>[]) {
    return runFlow(chat, { history });
}
