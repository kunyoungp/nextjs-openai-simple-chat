'use client';

import { useChat } from '@ai-sdk/react';
import ChatInput from '@/components/chat-input';
import MessageActions from '@/components/message-actions';
import MarkdownMessage from '@/components/markdown-message';
import EditableMessage from '@/components/editable-message';
import { useEffect, useRef, useState } from 'react';

export default function Chat() {
  const { error, status, sendMessage, messages, regenerate, stop, setMessages } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [feedbacks, setFeedbacks] = useState<Record<string, 'positive' | 'negative'>>({});

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFeedback = (messageId: string, feedback: 'positive' | 'negative') => {
    setFeedbacks(prev => ({ ...prev, [messageId]: feedback }));
    console.log(`Message ${messageId} feedback:`, feedback);
  };

  const handleEditMessage = (messageIndex: number, newContent: string) => {
    // Remove all messages after the edited one
    const updatedMessages = messages.slice(0, messageIndex);

    // Update the edited message content
    const editedMessage = { ...messages[messageIndex] };
    if (editedMessage.parts[0]?.type === 'text') {
      editedMessage.parts[0].text = newContent;
    }

    // Set the new messages array and resend
    setMessages([...updatedMessages, editedMessage]);

    // Resend the edited message
    sendMessage({ text: newContent });
  };

  const examplePrompts = [
    {
      title: "Explain a concept",
      prompt: "Explain quantum computing in simple terms"
    },
    {
      title: "Get creative",
      prompt: "Write a haiku about coding"
    },
    {
      title: "Solve a problem",
      prompt: "How do I center a div in CSS?"
    },
    {
      title: "Learn something new",
      prompt: "What are the benefits of TypeScript?"
    }
  ];

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          /* Welcome Screen */
          <div className="flex flex-col items-center justify-center h-full px-4 py-12">
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h1 className="mb-2 text-4xl font-bold">How can I help you today?</h1>
              <p className="text-muted-foreground">Ask me anything or try one of these examples</p>
            </div>

            {/* Example Prompts */}
            <div className="grid w-full max-w-3xl grid-cols-1 gap-3 md:grid-cols-2">
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage({ text: example.prompt })}
                  className="p-4 text-left transition-all border rounded-lg bg-card hover:bg-accent hover:shadow-md group"
                >
                  <div className="mb-1 text-sm font-semibold">{example.title}</div>
                  <div className="text-sm text-muted-foreground group-hover:text-accent-foreground">
                    {example.prompt}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="w-full max-w-3xl px-4 py-8 mx-auto">
            {messages.map((m, index) => {
              const messageText = m.parts.find(p => p.type === 'text')?.text || '';
              const isLastAssistantMessage = m.role === 'assistant' && index === messages.length - 1;

              return (
                <div
                  key={m.id}
                  className={`flex gap-4 mb-8 animate-fade-in group ${
                    m.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {m.role === 'assistant' && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                  )}
                  <div className={`flex-1 max-w-[80%]`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        m.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      {m.role === 'assistant' ? (
                        <MarkdownMessage content={messageText} />
                      ) : (
                        <EditableMessage
                          content={messageText}
                          onEdit={(newContent) => handleEditMessage(index, newContent)}
                        />
                      )}
                    </div>
                    {m.role === 'assistant' && (
                      <MessageActions
                        messageText={messageText}
                        onRegenerate={isLastAssistantMessage ? regenerate : undefined}
                        onFeedback={(feedback) => handleFeedback(m.id, feedback)}
                        showRegenerate={isLastAssistantMessage && status === 'ready'}
                      />
                    )}
                  </div>
                  {m.role === 'user' && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}

            {(status === 'submitted' || status === 'streaming') && (
              <div className="flex gap-4 mb-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="rounded-2xl px-4 py-3 bg-muted">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="flex gap-4 mb-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-destructive flex items-center justify-center">
                  <svg className="w-5 h-5 text-destructive-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="rounded-2xl px-4 py-3 bg-destructive/10">
                  <div className="mb-2 text-destructive">An error occurred.</div>
                  <button
                    type="button"
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() => regenerate()}
                  >
                    Retry
                  </button>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="border-t bg-background">
        <div className="w-full max-w-3xl px-4 py-4 mx-auto">
          <ChatInput status={status} onSubmit={text => sendMessage({ text })} stop={stop} />
        </div>
      </div>
    </div>
  );
}
