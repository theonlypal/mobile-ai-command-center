import { NextResponse } from 'next/server';
import { callAIProvider } from '@/lib/aiClient';

type Task = 'summarize' | 'rewrite' | 'email' | 'tasks' | 'createPdfSummary';

export async function GET() {
  const configured = Boolean(process.env.AI_API_KEY);
  return NextResponse.json({ configured });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { task, inputText, metadata } = body as { task: Task; inputText: string; metadata?: Record<string, any> };
  if (!task || !inputText) {
    return NextResponse.json({ success: false, error: 'Missing task or inputText' }, { status: 400 });
  }

  const apiKey = process.env.AI_API_KEY;
  const configured = Boolean(apiKey);

  if (!configured) {
    const simulated = `AI not configured. Simulated ${task} for input: ${inputText.slice(0, 120)}...`;
    return NextResponse.json({ success: true, result: simulated });
  }

  const result = await callAIProvider({ task, inputText, metadata, apiKey: apiKey! });
  if (result.startsWith('AI request failed')) {
    return NextResponse.json({ success: false, error: result });
  }
  return NextResponse.json({ success: true, result });
}
