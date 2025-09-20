'use client';

export default function BestResponseSection({ responses, selectedModels }) {
  const getModelDisplayName = (modelId) => {
    const modelNames = {
      'openai/gpt-3.5-turbo': 'ChatGPT',
      'anthropic/claude-3-haiku': 'Claude',
      'meta-llama/llama-3.1-70b-instruct': 'Llama',
      'google/gemini-flash-1.5': 'Gemini',
      'mistralai/mistral-7b-instruct': 'Mistral',
      'microsoft/phi-3-mini-128k-instruct': 'Phi-3',
      'qwen/qwen-2.5-7b-instruct': 'Qwen'
    };
    return modelNames[modelId] || modelId.split('/')[1] || modelId;
  };

  if (!responses || Object.keys(responses).length === 0) {
    return null;
  }

  // Simple logic to determine best response (longest response for now)
  const getBestResponse = () => {
    let bestModel = null;
    let bestResponse = '';
    let maxLength = 0;

    Object.entries(responses).forEach(([model, response]) => {
      if (response && response.length > maxLength) {
        maxLength = response.length;
        bestModel = model;
        bestResponse = response;
      }
    });

    return { model: bestModel, response: bestResponse };
  };

  const { model: bestModel, response: bestResponse } = getBestResponse();

  if (!bestModel || !bestResponse) {
    return null;
  }

  return (
    <div className="mt-8 p-6 bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border-2 border-yellow-400/30 rounded-2xl shadow-2xl animate-fade-in">
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 text-black rounded-2xl shadow-lg">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Best Response</h3>
          <p className="text-yellow-300 text-sm">
            From: {getModelDisplayName(bestModel)}
          </p>
        </div>
      </div>
      
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <div className="prose prose-lg max-w-none">
          <div className="whitespace-pre-wrap text-gray-100 leading-relaxed">
            {bestResponse}
          </div>
        </div>
      </div>
      
      <div className="mt-4 text-sm text-gray-300 bg-white/5 rounded-lg p-3">
        <p>
          <strong className="text-yellow-300">Selection criteria:</strong> Longest response (future: user upvotes, quality metrics)
        </p>
      </div>
    </div>
  );
}