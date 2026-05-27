import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { clientName, projectType, description, budget, timeline, yourName } = await req.json();

  const prompt = `You are a professional freelance proposal writer. Generate a complete, polished project proposal based on these details:

Client: ${clientName}
Project Type: ${projectType}
Description: ${description}
Budget Range: ${budget}
Timeline: ${timeline}
Freelancer/Studio: ${yourName}

Generate a professional proposal with these clearly labeled sections:
1. EXECUTIVE SUMMARY
2. SCOPE OF WORK
3. DELIVERABLES
4. TIMELINE & MILESTONES
5. INVESTMENT
6. TERMS & CONDITIONS
7. NEXT STEPS

Keep it professional, confident, and client-focused. Use specific language, not generic filler. Be concise but complete.`;

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    });
    const text = message.content[0].type === 'text' ? message.content[0].text : '';
    return NextResponse.json({ proposal: text });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to generate' }, { status: 500 });
  }
}
