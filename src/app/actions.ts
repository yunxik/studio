"use server";

import { chat } from '@/ai/flows/chat';

export async function getAiChatResponse(userMessage: string) {
    // We directly call the flow function here, as it's a server action.
    // The `runFlow` from `@genkit-ai/next/client` is not needed in this setup.
    return chat(userMessage);
}
