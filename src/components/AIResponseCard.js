'use client';

export default function AIResponseCard({ model, response, isLoading, error, animationDelay = 0 }) {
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

  const getModelColor = (modelId) => {
    if (modelId.includes('openai')) return 'border-green-400 bg-green-900/10';
    if (modelId.includes('anthropic')) return 'border-orange-400 bg-orange-900/10';
    if (modelId.includes('meta-llama')) return 'border-purple-400 bg-purple-900/10';
    if (modelId.includes('google')) return 'border-blue-400 bg-blue-900/10';
    if (modelId.includes('mistral')) return 'border-indigo-400 bg-indigo-900/10';
    if (modelId.includes('microsoft')) return 'border-cyan-400 bg-cyan-900/10';
    if (modelId.includes('qwen')) return 'border-pink-400 bg-pink-900/10';
    return 'border-gray-400 bg-gray-900/10';
  };

  const handleCopy = () => {
    if (response) {
      navigator.clipboard.writeText(response);
      // You could add a toast notification here
    }
  };

  const handleRegenerate = () => {
    // This would trigger a new request for this specific model
    // For now, we'll just log it
    console.log('Regenerate for model:', model);
  };

  return (
    <div 
      className={`glass rounded-2xl p-6 border-2 ${getModelColor(model)} hover-lift transition-all duration-300 animate-fade-in`}
      style={{ animationDelay: `${animationDelay}s` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-sm">
              {model.split('/')[1]?.charAt(0).toUpperCase() || 'AI'}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              {getModelDisplayName(model)}
            </h3>
            <p className="text-xs text-gray-400">AI Model Response</p>
          </div>
        </div>
        
        {response && (
          <div className="flex space-x-2">
            <button
              onClick={handleCopy}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-110"
              title="Copy response"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={handleRegenerate}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-110"
              title="Regenerate response"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="min-h-[200px]">
        {isLoading && !response && !error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center animate-fade-in">
              <div className="text-6xl mb-4 animate-float">💭</div>
              <p className="text-gray-300 text-lg font-medium">Waiting for response...</p>
              <div className="mt-4 flex justify-center space-x-2">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center animate-fade-in">
              <div className="text-6xl mb-4">⚠️</div>
              <p className="text-red-400 text-lg font-medium">Error occurred</p>
              <p className="text-gray-400 text-sm mt-2">{error}</p>
            </div>
          </div>
        )}

        {response && (
          <div className="animate-fade-in">
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-gray-100 leading-relaxed">
                {response}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}