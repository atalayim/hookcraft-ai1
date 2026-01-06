// BU KODU route.ts İÇİNE YAPIŞTIR
import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { topic } = await req.json();

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ 
      role: "user", 
      content: `Konu: ${topic}. Bana 3 viral kanca ve 1 kısa video senaryosu yaz.` 
    }],
  });

  return NextResponse.json({
    hooks: response.choices[0].message.content,
    script: "Yukarıdaki kancalara uygun senaryo hazır!"
  });
}