import { NextRequest, NextResponse } from 'next/server';
import { evaluateAnswer } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return NextResponse.json({ 
        error: 'Missing API Key', 
        details: 'Please set a valid GEMINI_API_KEY in your .env.local file to enable AI features.' 
      }, { status: 401 });
    }
    const { question, userAnswer } = await req.json();
    const data = await evaluateAnswer(question, userAnswer);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to evaluate answer', details: error.message }, { status: 500 });
  }
}
