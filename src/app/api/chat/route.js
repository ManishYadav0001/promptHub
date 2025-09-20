import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      console.error("❌ OPENROUTER_API_KEY missing");
      return NextResponse.json({ error: "Missing API key" }, { status: 500 });
    }

    const { prompt, models } = await request.json();

    if (!prompt || !models || models.length === 0) {
      return NextResponse.json({ error: "Prompt or models missing" }, { status: 400 });
    }

    const results = {};

    for (const model of models) {
      const messages = [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: prompt }
      ];

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 1000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        results[model] = `Error: ${text}`;
        continue;
      }

      const data = await response.json();
      results[model] = data.choices[0]?.message?.content || "No response";
    }

    return NextResponse.json({ responses: results });

  } catch (error) {
    console.error("❌ Chat API error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}