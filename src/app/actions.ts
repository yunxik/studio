
'use server';

const API_URL = "https://api.stack-ai.com/inference/v0/run/98101235-0cb1-444b-9e13-633f524ce17c/68a568a0bc6ecbd6acead5c6";
const headers = {
  'Authorization': 'Bearer cefe67fe-d89d-4d07-8605-b844fdd1804a',
  'Content-Type': 'application/json'
};

export async function getAiChatResponse(userMessage: string, userId: string): Promise<string> {
  const payload = {
    "user_id": userId,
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
      throw new Error(`API request failed with status ${response.status}: ${errorText}`);
    }
    
    const jsonResponse = await response.json();
    
    // Extract the message from one of the possible keys
    const aiMessage = jsonResponse['out-0'] || jsonResponse['text'] || (jsonResponse.outputs && jsonResponse.outputs['out-0']);

    if (typeof aiMessage === 'string') {
      return aiMessage;
    }
    
    return "Sorry, I received an unexpected response format.";

  } catch (e: any) {
    console.error('Error getting AI response:', e);
    return `Error: ${e.message}`;
  }
}
