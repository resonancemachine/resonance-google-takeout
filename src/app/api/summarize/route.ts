import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: Request) {
  try {
    const { queries } = await req.json();

    if (!Array.isArray(queries) || queries.length === 0) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      // Fallback if no API key is provided
      const summaries = queries.map(q => {
        const text = typeof q === 'string' ? q : '';
        return text.length > 50 ? text.substring(0, 47) + '...' : text;
      });
      return NextResponse.json({ summaries });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `Summarize each of the following search queries into a highly concise title (maximum 50 characters). Respond ONLY with a JSON object containing a \`summaries\` array of strings in the exact same order as the input.\n\nInput Queries:\n${JSON.stringify(queries, null, 2)}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content || '{}';
    const parsed = JSON.parse(content);
    
    if (parsed.summaries && Array.isArray(parsed.summaries)) {
      return NextResponse.json({ summaries: parsed.summaries });
    } else {
      throw new Error('Invalid response format from AI');
    }
  } catch (error) {
    console.error('Summarization API Error:', error);
    return NextResponse.json({ error: 'Failed to summarize' }, { status: 500 });
  }
}
