
'use server';

import { chat } from '@/ai/flows/chat';
import { StreamPart } from 'genkit';

export async function getAiChatResponse(userMessage: string): Promise<ReadableStream<string>> {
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
      } catch (e) {
        console.error('Error during AI chat response streaming', e);
        controller.error(e);
      } finally {
        controller.close();
      }
    },
  });

  return stream;
}
