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
    const API_URL =
      'https://api.stack-ai.com/inference/v0/run/98101235-0cb1-444b-9e13-633f524ce17c/68a568a0bc6ecbd6acead5c6';
    const headers = {
      Authorization: 'Bearer cefe67fe-d89d-4d07-8605-b844fdd1804a',
      'Content-Type': 'application/json',
    };
    const payload = {
      user_id: '0001',
      'in-0': userMessage,
      stream: true,
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `API request failed with status ${response.status}: ${errorText}`
      );
      throw new Error(`API request failed with status ${response.status}`);
    }

    if (!response.body) {
      throw new Error('Response body is null');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    try {
      while (true) {
        const {value, done} = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, {stream: true});
        const lines = chunk.split('\n\n');

        for (const line of lines) {
          if (line.startsWith('data:')) {
            const dataContent = line.substring(5).trim();
            if (dataContent === '[DONE]') {
              break;
            }
            try {
              const parsed = JSON.parse(dataContent);
              if (parsed.result && parsed.result.stream) {
                 const chunkContent = parsed.result.stream;
                 fullResponse += chunkContent;
                 stream.chunk(chunkContent);
              } else if (parsed?.outputs?.['out-0']) {
                  const finalOutput = parsed.outputs['out-0'];
                  // This handles cases where the API might send a non-streaming final response
                  if (finalOutput && typeof finalOutput === 'string' && finalOutput !== fullResponse) {
                    const newContent = finalOutput.substring(fullResponse.length);
                    stream.chunk(newContent);
                    fullResponse = finalOutput;
                  }
              }
            } catch (e) {
              // Not a JSON object, might be a simple string chunk
               if (typeof line === 'string' && !line.startsWith('data:')) {
                 stream.chunk(line);
                 fullResponse += line;
               }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error reading stream:', error);
      throw new Error('Failed to read streaming response');
    }

    return fullResponse;
  }
);
