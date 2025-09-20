'use client';

import { useState } from 'react';

export default function PromptInput({ onSendPrompt, isLoading, selectedModelsCount }) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && selectedModelsCount > 0 && !isLoading) {
      onSendPrompt(prompt.trim());
      setPrompt('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="flex items-end space-x-4">
        {/* Main Input Area */}
        <div className="flex-1 relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              selectedModelsCount === 0 
                ? "Select at least one AI model to start chatting..." 
                : `Ask ${selectedModelsCount} AI model${selectedModelsCount !== 1 ? 's' : ''} anything...`
            }
            disabled={selectedModelsCount === 0 || isLoading}
            className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-400 focus:bg-white/10 resize-none disabled:bg-white/5 disabled:cursor-not-allowed transition-all duration-300"
            rows={3}
          />
          
          {/* Send Button */}
          <button
            type="submit"
            disabled={!prompt.trim() || selectedModelsCount === 0 || isLoading}
            className="absolute right-2 bottom-2 p-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 hover:scale-110 shadow-lg"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>
      </form>
      
      {/* Helper Text */}
      <div className="mt-2 text-xs text-gray-400">
        {selectedModelsCount === 0 ? (
          <span>Please select at least one AI model from the sidebar</span>
        ) : (
          <span>Press Enter to send, Shift+Enter for new line</span>
        )}
      </div>
    </div>
  );
}