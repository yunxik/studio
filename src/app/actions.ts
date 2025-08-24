'use server';

const API_URL = "https://api.stack-ai.com/inference/v0/run/98101235-0cb1-444b-9e13-633f524ce17c/68a568a0bc6ecbd6acead5c6";
const headers = {
  'Authorization': 'Bearer cefe67fe-d89d-4d07-8605-b844fdd1804a',
  'Content-Type': 'application/json'
};

export async function getAiChatResponse(userMessage: string): Promise<ReadableStream<string>> {
  const payload = {
    "user_id": "0001",
    "in-0": userMessage
  };

  const stream = new ReadableStream({
    async start(controller) {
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
        
        // Assuming the response structure is something like: {"out-0": "the ai response"}
        // You might need to adjust the key 'out-0' based on the actual API response.
        const aiMessage = jsonResponse['out-0'] || jsonResponse['text'] || (jsonResponse.outputs && jsonResponse.outputs['out-0']) || "Sorry, I couldn't get a response.";
        
        if (typeof aiMessage === 'string') {
             // Fake streaming for non-streaming APIs
            let pos = 0;
            const interval = setInterval(() => {
              if (pos < aiMessage.length) {
                controller.enqueue(aiMessage.charAt(pos));
                pos++;
              } else {
                clearInterval(interval);
                controller.close();
              }
            }, 50); // Adjust delay for typing speed
        } else {
            controller.enqueue("Error: Unexpected response format from AI.");
            controller.close();
        }

      } catch (e: any) {
        console.error('Error during AI chat response', e);
        controller.error(e);
        controller.close();
      }
    },
  });

  return stream;
}
