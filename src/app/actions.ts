
'use server';

import { chat } from '@/ai/flows/chat';

export async function getAiChatResponse(userMessage: string): Promise<ReadableStream<string>> {
  if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
    throw new Error('Please pass in the API key or set the GEMINI_API_KEY or GOOGLE_API_KEY environment variable in the .env file.');
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const flowResponse = await chat({ userMessage });
        const flowStream = flowResponse.stream();

        for await (const chunk of flowStream) {
          if (chunk.text) {
            controller.enqueue(chunk.text);
          }
        }
      } catch (e: any) {
        console.error('Error during AI chat response streaming', e);
        controller.error(e);
      } finally {
        controller.close();
      }
    },
  });

  return stream;
}
