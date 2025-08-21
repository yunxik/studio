'use server';

import {ai} from '../genkit';
import {z} from 'zod';

const API_URL = "https://api.stack-ai.com/inference/v0/run/98101235-0cb1-444b-9e13-633f524ce17c/68a568a0bc6ecbd6acead5c6";
const headers = {
  'Authorization': 'Bearer cefe67fe-d89d-4d07-8605-b844fdd1804a',
  'Content-Type': 'application/json'
};

const chatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })),
});

export const chat = ai.defineFlow(
  {
    name: 'chat',
    inputSchema: chatInputSchema,
    outputSchema: z.string(),
  },
  async ({history}) => {
    const userMessage = history[history.length - 1]?.content || '';
    
    const payload = {
      "user_id": "0001",
      "in-0": userMessage
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API request failed with status ${response.status}: ${errorText}`);
        throw new Error(`API request failed with status ${response.status}`);
      }
      
      const result = await response.json();
      // The API response seems to have the output in `outputs['out-0']`
      const output = result?.outputs?.['out-0'];
      
      if (typeof output === 'string') {
        return output;
      }
      
      // Fallback if the structure is different
      return JSON.stringify(result);

    } catch (error) {
      console.error("Error calling Stack AI API:", error);
      return "Sorry, I encountered an error while trying to respond.";
    }
  }
);
