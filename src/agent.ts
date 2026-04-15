export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export async function chat(
  userMessage: string,
  model: string,
  apiKey: string,
  conversationHistory: Message[] = []
): Promise<string> {
  const messages: Message[] = [...conversationHistory, { role: 'user', content: userMessage }];

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenRouter API error: ${response.status} ${error}`);
  }

  const data = (await response.json()) as { choices: Array<{ message: { content: string } }> };
  return data.choices[0].message.content;
}
