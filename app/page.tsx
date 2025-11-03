'use client';

import { useChat } from '@ai-sdk/react';
import ChatInput from '@/components/chat-input';
import ChatSidebar from '@/components/chat-sidebar';
import { useEffect, useRef, useState, useCallback } from 'react';
import {
  getAllConversations,
  saveConversation,
  deleteConversation,
  getConversation,
  generateConversationId,
  generateTitleFromMessage,
  type ChatConversation,
} from '@/lib/chat-storage';

export default function Chat() {
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { error, status, sendMessage, messages, regenerate, stop, setMessages } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load conversations on mount
  useEffect(() => {
    const loadedConversations = getAllConversations();
    setConversations(loadedConversations);
  }, []);

  // Save current conversation when messages change
  useEffect(() => {
    if (messages.length === 0) return;

    const saveCurrentConversation = () => {
      let conversationId = currentConversationId;

      // Create new conversation if none exists
      if (!conversationId) {
        conversationId = generateConversationId();
        setCurrentConversationId(conversationId);
      }

      // Generate title from first user message if this is a new conversation
      const existingConv = conversations.find(c => c.id === conversationId);
      const title = existingConv?.title || (() => {
        const firstUserMessage = messages.find(m => m.role === 'user');
        if (firstUserMessage && firstUserMessage.parts[0]?.type === 'text') {
          return generateTitleFromMessage(firstUserMessage.parts[0].text);
        }
        return 'New Chat';
      })();

      const conversation: ChatConversation = {
        id: conversationId,
        title,
        messages,
        createdAt: existingConv?.createdAt || Date.now(),
        updatedAt: Date.now(),
      };

      saveConversation(conversation);

      // Reload conversations to update the list
      setConversations(getAllConversations());
    };

    saveCurrentConversation();
  }, [messages, currentConversationId, conversations]);

  // Handlers for sidebar actions
  const handleNewChat = useCallback(() => {
    setCurrentConversationId(null);
    setMessages([]);
    setIsSidebarOpen(false);
  }, [setMessages]);

  const handleSelectConversation = useCallback((id: string) => {
    const conversation = getConversation(id);
    if (conversation) {
      setCurrentConversationId(id);
      setMessages(conversation.messages);
      setIsSidebarOpen(false);
    }
  }, [setMessages]);

  const handleDeleteConversation = useCallback((id: string) => {
    deleteConversation(id);
    setConversations(getAllConversations());

    // If we deleted the current conversation, start a new one
    if (id === currentConversationId) {
      handleNewChat();
    }
  }, [currentConversationId, handleNewChat]);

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
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <ChatSidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onDeleteConversation={handleDeleteConversation}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 h-screen bg-background">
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
            {messages.map(m => (
              <div
                key={m.id}
                className={`flex gap-4 mb-6 animate-fade-in ${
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
                <div
                  className={`rounded-2xl px-4 py-3 max-w-[80%] ${
                    m.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words">
                    {m.parts.map((part, i) => {
                      if (part.type === 'text') {
                        return <span key={i}>{part.text}</span>;
                      }
                      return null;
                    })}
                  </div>
                </div>
                {m.role === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}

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
    </div>
  );
}
