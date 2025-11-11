'use client';

import { useChat } from '@ai-sdk/react';
import { Button } from '@/components/ui/button';
import { MessageContent } from '@/app/components/MessageContent';
import { useState } from 'react';

export default function ChatPage() {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat({});

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto h-[calc(100vh-4rem)] flex flex-col p-4">
        {/* Chat Header */}
        <div className="bg-white rounded-t-2xl shadow-lg p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-indigo-600">Chat with Robi</h1>
          <p className="text-gray-600 mt-1">Your AI-powered chore helper is here to assist!</p>
        </div>

        {/* Messages Container */}
        <div className="flex-1 bg-white shadow-lg overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-6 py-3 ${
                  message.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800'
                }`}
              >
                {message.parts.map((part, i) => {
                  switch (part.type) {
                    case 'text':
                      return (
                        <MessageContent
                          key={`${message.id}-${i}`}
                          content={part.text}
                          isUser={message.role === 'user'}
                        />
                      );
                  }
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage({ text: input });
            setInput('');
          }}
          className="bg-white rounded-b-2xl shadow-lg p-6 border-t border-gray-200"
        >
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.currentTarget.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <Button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
