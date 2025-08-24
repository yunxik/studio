'use server';
/**
 * @fileOverview A simple chat flow that streams responses.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const chatInputSchema = z.object({
  userMessage: z.string(),
});

export const chat = ai.defineFlow(
  {
    name: 'chat',
    inputSchema: chatInputSchema,
    outputSchema: z.string(),
    stream: true,
  },
  async ({userMessage}, stream) => {
    const llmResponse = await ai.generate({
      prompt: userMessage,
      model: ai.model,
      stream: true,
    });

    for await (const chunk of llmResponse.stream()) {
      stream.chunk(chunk.text());
    }
    
    const output = await llmResponse.text();
    return output;
  }
);
