'use server';
/**
 * @fileOverview A simple chat flow that returns a streaming response.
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
    outputSchema: z.any(), // The response will be a stream
  },
  async ({userMessage}) => {
    // Generate the streaming response
    return ai.generate({
      prompt: userMessage,
      model: 'googleai/gemini-2.0-flash',
      stream: true,
    });
  }
);
