'use server';

import {ai} from '../genkit';
import {z} from 'zod';

const messageSchema = z.object({
  id: z.string().optional(),
  timestamp: z.string().optional(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

export const suggestReplies = ai.defineFlow(
  {
    name: 'suggestReplies',
    inputSchema: z.object({
      history: z.array(messageSchema),
    }),
    outputSchema: z.object({
      replies: z.array(z.string()),
    }),
  },
  async ({history}) => {
    const lastMessage = history[history.length - 1];

    if (!lastMessage || lastMessage.role !== 'assistant') {
      return {replies: []};
    }

    const prompt = `Based on the last message from the assistant, generate 3 short, relevant, and engaging replies for the user. Output ONLY a JSON array of strings.
    
    Conversation history:
    ${history.map(m => `${m.role}: ${m.content}`).join('\n')}
    
    Last assistant message: "${lastMessage.content}"
    
    Generate 3 user replies in a JSON array format like ["reply 1", "reply 2", "reply 3"].`;

    const llmResponse = await ai.generate({
      model: ai.model,
      prompt: prompt,
      config: {
        temperature: 0.8,
      },
      output: {
        format: 'json',
        schema: z.object({
          replies: z.array(z.string()),
        }),
      },
    });

    return llmResponse.output ?? {replies: []};
  }
);
