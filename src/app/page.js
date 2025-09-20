'use client';

import { useState } from 'react';
import ModelSelector from '../components/ModelSelector';
import AIResponseCard from '../components/AIResponseCard';
import PromptInput from '../components/PromptInput';
import BestResponseSection from '../components/BestResponseSection';

export default function Home() {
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

  const [selectedModels, setSelectedModels] = useState([]);
  const [responses, setResponses] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: 'hi who are you', timestamp: new Date() }
  ]);
  const [currentChatId, setCurrentChatId] = useState(1);

  const handleModelToggle = (modelId) => {
    setSelectedModels(prev => {
      if (prev.includes(modelId)) {
        // Remove model and its response
        const newResponses = { ...responses };
        delete newResponses[modelId];
        setResponses(newResponses);
        
        const newErrors = { ...errors };
        delete newErrors[modelId];
        setErrors(newErrors);
        
        return prev.filter(id => id !== modelId);
      } else {
        return [...prev, modelId];
      }
    });
  };

  const handleSendPrompt = async (prompt) => {
    if (selectedModels.length === 0) return;

    setIsLoading(true);
    setErrors({});
    
    // Initialize responses with loading state
    const initialResponses = {};
    selectedModels.forEach(model => {
      initialResponses[model] = null;
    });
    setResponses(initialResponses);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          models: selectedModels,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.responses) {
        setResponses(data.responses);
      }
      
      if (data.errors) {
        setErrors(data.errors);
      }
    } catch (error) {
      console.error('Error in chat API:', error);
      const errorResponses = {};
      selectedModels.forEach(model => {
        errorResponses[model] = `Error: ${error.message}`;
      });
      setResponses(errorResponses);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-cyan-900/20"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-transparent to-transparent"></div>
      
      {/* Floating Elements */}
      <div className="fixed top-20 left-10 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-xl animate-float"></div>
      <div className="fixed top-40 right-20 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="fixed bottom-20 left-1/4 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-80 glass border-r border-white/10 flex flex-col animate-slide-in">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold gradient-text">PromptHub</h1>
            </div>
          </div>

          {/* New Chat Button */}
          <div className="p-4">
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-3 rounded-xl font-medium flex items-center justify-center space-x-2 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 hover-lift btn-animate shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Chat</span>
            </button>
          </div>

          {/* Projects Section */}
          <div className="px-4 py-2">
            <div className="flex items-center justify-between group">
              <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide group-hover:text-white transition-colors">Projects</h3>
              <button className="p-1 text-gray-400 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            <div className="mt-2 space-y-1">
              <div className="p-2 text-sm text-gray-400 hover:text-white cursor-pointer rounded-lg hover:bg-white/5 transition-colors">
                AI Comparison Tool
              </div>
            </div>
          </div>

          {/* AI Models Section */}
          <div className="flex-1 px-4 py-2">
            <div className="flex items-center justify-between group mb-4">
              <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide group-hover:text-white transition-colors">AI Models</h3>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <ModelSelector 
              selectedModels={selectedModels}
              onModelToggle={handleModelToggle}
            />
          </div>

          {/* Chat History */}
          <div className="px-4 py-2 border-t border-white/10">
            <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide mb-2">Chat History</h3>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {chatHistory.map((chat) => (
                <div 
                  key={chat.id}
                  className={`p-2 text-sm cursor-pointer rounded-lg transition-colors ${
                    currentChatId === chat.id 
                      ? 'bg-indigo-500/20 text-white border border-indigo-400/30' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  onClick={() => setCurrentChatId(chat.id)}
                >
                  <div className="truncate">{chat.title}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {chat.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Profile */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-sm font-bold">U</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">User</div>
                <div className="text-xs text-gray-400 truncate">Free Plan</div>
              </div>
              <button className="p-1 text-gray-400 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Model Tabs */}
          <div className="glass border-b border-white/10 p-4">
            <div className="flex space-x-4 overflow-x-auto">
              {selectedModels.map((model, index) => (
                <div 
                  key={model} 
                  className="flex items-center space-x-3 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl px-4 py-3 min-w-0 border border-indigo-400/30 hover-lift transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-white truncate">
                    {getModelDisplayName(model)}
                  </span>
                  <button
                    onClick={() => handleModelToggle(model)}
                    className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200 shadow-lg"
                  >
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              ))}
              {selectedModels.length === 0 && (
                <div className="text-gray-300 text-sm flex items-center space-x-2">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                  <span>Select models from the sidebar to start</span>
                </div>
              )}
            </div>
          </div>

          {/* Response Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {selectedModels.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center animate-fade-in">
                  <div className="text-8xl mb-6 animate-float">🚀</div>
                  <h2 className="text-3xl font-bold gradient-text mb-4">Welcome to PromptHub</h2>
                  <p className="text-gray-300 text-lg mb-8 max-w-md">
                    Select AI models from the sidebar to start comparing their responses to your prompts.
                  </p>
                  <div className="flex justify-center space-x-4 text-sm text-gray-400">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                      <span>Free AI Models</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span>Real-time Comparison</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <span>Best Response Selection</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Response Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {selectedModels.map((model, index) => (
                    <AIResponseCard
                      key={model}
                      model={model}
                      response={responses[model]}
                      isLoading={isLoading && responses[model] === null}
                      error={errors[model]}
                      animationDelay={index * 0.1}
                    />
                  ))}
                </div>

                {/* Best Response Section */}
                {Object.keys(responses).length > 0 && !isLoading && (
                  <BestResponseSection responses={responses} selectedModels={selectedModels} />
                )}
              </div>
            )}
          </div>

          {/* Prompt Input */}
          <div className="glass border-t border-white/10 p-6">
            <PromptInput 
              onSendPrompt={handleSendPrompt}
              selectedModelsCount={selectedModels.length}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}