export interface AIRequest {
  task: 'summarize' | 'rewrite' | 'email' | 'tasks' | 'createPdfSummary';
  inputText: string;
  metadata?: Record<string, any>;
  apiKey?: string;
}

export async function callAIProvider({ task, inputText, metadata, apiKey }: AIRequest): Promise<string> {
  const endpoint = 'https://api.openai.com/v1/chat/completions';
  const systemPrompt = `You are an assistant that ${task}`;
  if (!apiKey) {
    return `AI not configured. Simulated ${task} output for: ${inputText.slice(0, 120)}...`;
  }
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: inputText },
          metadata ? { role: 'system', content: `Context: ${JSON.stringify(metadata)}` } : null,
        ].filter(Boolean),
        temperature: 0.3,
      }),
    });
    if (!response.ok) {
      throw new Error(await response.text());
    }
    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || 'AI returned no content';
    return result;
  } catch (error: any) {
    console.error('AI provider error', error);
    return `AI request failed: ${error?.message || 'unknown error'}`;
  }
}
