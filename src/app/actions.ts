"use server";

import { Message } from "@/types";
import { runFlow } from '@genkit-ai/next/client';
import { chat } from '@/ai/flows/chat';
import { suggestReplies } from '@/ai/flows/suggestReplies';

export async function getAiChatResponse(history: Omit<Message, 'id' | 'timestamp'>[]) {
    return runFlow(chat, { history });
}

export async function getSmartReplies(history: Omit<Message, 'id' | 'timestamp'>[]) {
    return runFlow(suggestReplies, { history });
}
