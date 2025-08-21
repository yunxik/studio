'use server';

import {ai} from '../genkit';
import {z} from 'zod';

const messageSchema = z.object({
  id: z.string().optional(),
  timestamp: z.string().optional(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

export const chat = ai.defineFlow(
  {
    name: 'chat',
    inputSchema: z.object({
      history: z.array(messageSchema),
    }),
    outputSchema: z.string(),
    stream: true,
  },
  async ({history}) => {
    const model = ai.model;
    const prompt = `You are a helpful and friendly AI assistant named GradientChat. Keep your responses concise and conversational.
    
    Conversation history:
    ${history.map(m => `${m.role}: ${m.content}`).join('\n')}
    assistant:`;

    const {stream} = await ai.generate({
      prompt,
      model: model!,
      stream: true,
    });

    return stream;
  }
);
