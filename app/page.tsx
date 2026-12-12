
'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export default function ChatPage() {
  const [input, setInput] = useState('');
  const [apiError, setApiError] = useState('');

  const {
    messages,
    sendMessage,
    status,
    error,
    regenerate,
    stop,
  } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),

    onError: (error) => {
      console.error('Chat error:', error);
      setApiError(error.message || 'Something went wrong.');
    },

    onFinish: () => {
      setApiError('');
    },
  });

  const isLoading =
    status === 'submitted' || status === 'streaming';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    setApiError('');

    sendMessage({ text: input });
    setInput('');
  };

  const handleRetry = () => {
    setApiError('');
    regenerate();
  };

  return (
    <div className="max-w-3xl mx-auto p-6 min-h-screen flex flex-col">

      <h1 className="text-2xl font-bold mb-6">
        AI Coding Agent
      </h1>

      {/* Messages */}
      <div className="flex-1 space-y-4">

        {messages.map((message) => (
          <div
            key={message.id}
            className={`p-4 rounded-lg ${
              message.role === 'user'
                ? 'bg-blue-50'
                : 'bg-gray-100'
            }`}
          >
            <strong>
              {message.role === 'user' ? 'You' : 'AI'}
            </strong>

            {message.parts.map((part, index) =>
              part.type === 'text' ? (
                <p
                  key={index}
                  className="whitespace-pre-wrap mt-2"
                >
                  {part.text}
                </p>
              ) : null
            )}
          </div>
        ))}

        {status === 'submitted' && (
          <p className="text-gray-500 animate-pulse">
            AI is thinking...
          </p>
        )}

        {/* Error handling */}
        {(apiError || error) && (
          <div className="border border-red-300 bg-red-50 p-4 rounded-lg">
            <p className="text-red-700 text-sm">
              {apiError || error?.message}
            </p>

            <button
              onClick={handleRetry}
              className="text-sm text-red-800 underline mt-2"
            >
              Retry
            </button>
          </div>
        )}

      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 mt-6"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your AI agent..."
          disabled={isLoading}
          className="flex-1 border rounded-lg p-3"
        />

        {isLoading ? (
          <button
            type="button"
            onClick={stop}
            className="bg-red-600 text-white px-5 rounded-lg"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            className="bg-black text-white px-5 rounded-lg disabled:opacity-50"
          >
            Send
          </button>
        )}
      </form>

    </div>
  );
}
