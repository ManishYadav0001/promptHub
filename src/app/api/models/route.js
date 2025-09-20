import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch models');
    }

    const data = await response.json();
    
    // Filter and format free models only with short names
    const freeModels = [
      'openai/gpt-3.5-turbo',
      'anthropic/claude-3-haiku',
      'meta-llama/llama-3.1-70b-instruct',
      'google/gemini-flash-1.5',
      'mistralai/mistral-7b-instruct',
      'microsoft/phi-3-mini-128k-instruct',
      'qwen/qwen-2.5-7b-instruct'
    ];

    const modelDisplayNames = {
      'openai/gpt-3.5-turbo': 'ChatGPT',
      'anthropic/claude-3-haiku': 'Claude',
      'meta-llama/llama-3.1-70b-instruct': 'Llama',
      'google/gemini-flash-1.5': 'Gemini',
      'mistralai/mistral-7b-instruct': 'Mistral',
      'microsoft/phi-3-mini-128k-instruct': 'Phi-3',
      'qwen/qwen-2.5-7b-instruct': 'Qwen'
    };

    const filteredModels = data.data
      .filter(model => freeModels.includes(model.id))
      .map(model => ({
        id: model.id,
        name: modelDisplayNames[model.id] || model.name || model.id.split('/')[1],
        context_length: model.context_length,
        pricing: model.pricing,
        free: true
      }));

    return NextResponse.json(filteredModels);
  } catch (error) {
    console.error('Error fetching models:', error);
    return NextResponse.json(
      { error: 'Failed to fetch models' },
      { status: 500 }
    );
  }
}