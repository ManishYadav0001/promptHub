'use client';

import { useState, useEffect } from 'react';

export default function ModelSelector({ selectedModels, onModelToggle }) {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await fetch('/api/models');
        if (!response.ok) {
          throw new Error('Failed to fetch models');
        }
        const data = await response.json();
        setModels(data);
      } catch (err) {
        setError(err.message);
        // Fallback models if API fails - only free models with short names
        setModels([
          { id: 'openai/gpt-3.5-turbo', name: 'ChatGPT', free: true },
          { id: 'anthropic/claude-3-haiku', name: 'Claude', free: true },
          { id: 'meta-llama/llama-3.1-70b-instruct', name: 'Llama', free: true },
          { id: 'google/gemini-flash-1.5', name: 'Gemini', free: true },
          { id: 'mistralai/mistral-7b-instruct', name: 'Mistral', free: true },
          { id: 'microsoft/phi-3-mini-128k-instruct', name: 'Phi-3', free: true },
          { id: 'qwen/qwen-2.5-7b-instruct', name: 'Qwen', free: true }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchModels();
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 text-sm p-3 bg-red-500/10 rounded-xl border border-red-500/20">
        Error loading models: {error}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {models.map((model) => (
        <div
          key={model.id}
          className={`p-3 rounded-xl cursor-pointer transition-all duration-300 border ${
            selectedModels.includes(model.id)
              ? 'bg-indigo-500/20 border-indigo-400/50 text-white'
              : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
          }`}
          onClick={() => onModelToggle(model.id)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                selectedModels.includes(model.id) ? 'bg-indigo-400' : 'bg-gray-500'
              }`}></div>
              <div>
                <div className="font-medium text-sm">{model.name}</div>
                <div className="text-xs text-gray-400">
                  {model.free ? 'Free' : 'Paid'} • {model.context_length ? `${Math.round(model.context_length / 1000)}K context` : 'Unknown context'}
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-400">
              {selectedModels.includes(model.id) ? 'Selected' : 'Click to select'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}