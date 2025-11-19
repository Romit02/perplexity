'use client';

import { useEffect, useRef, useState, Suspense, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ArrowUp, Plus } from 'lucide-react';
import { Message } from '@/types/chat';
import { MessageList } from '@/components/message-list';
import { parseStreamResponse } from '@/lib/stream-parser';
import { ThemeToggle } from '@/components/theme-toggle';

function ChatContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const initialQuerySent = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = useCallback(async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || isStreaming) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
    };

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      plan: [],
      sources: [],
      citations: [],
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput('');
    setIsStreaming(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://mock-askperplexity.piyushhhxyz.deno.net';
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: textToSend }),
      });

      if (!response.body) {
        throw new Error('No response body');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentEvent = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          // Handle SSE event type
          if (line.startsWith('event: ')) {
            currentEvent = line.slice(7).trim();
            continue;
          }
          
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            console.log('Raw SSE data:', data); // Debug log
            
            if (data === '[DONE]') {
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantMessage.id
                    ? { ...msg, isStreaming: false }
                    : msg
                )
              );
              continue;
            }

            if (!data.trim()) continue; // Skip empty lines

            try {
              const event = parseStreamResponse(data);
              
              // Skip events with empty content
              if (!event) continue;
              
              setMessages((prev) =>
                prev.map((msg) => {
                  if (msg.id !== assistantMessage.id) return msg;

                  if (event.type === 'plan' && event.status) {
                    return {
                      ...msg,
                      plan: [...(msg.plan || []), event.status],
                    };
                  }

                  if (event.type === 'sources' && event.url) {
                    const existingSource = msg.sources?.find(s => s.url === event.url);
                    if (existingSource) {
                      return {
                        ...msg,
                        sources: msg.sources?.map(s =>
                          s.url === event.url ? { ...s, status: event.status } : s
                        ),
                      };
                    }
                    return {
                      ...msg,
                      sources: [...(msg.sources || []), { url: event.url, status: event.status }],
                    };
                  }

                  if (event.type === 'answer' && event.content) {
                    return {
                      ...msg,
                      content: msg.content + event.content,
                    };
                  }

                  if (event.type === 'citations' && event.citations?.length) {
                    return {
                      ...msg,
                      citations: event.citations,
                    };
                  }

                  return msg;
                })
              );
            } catch (e) {
              console.error('Error parsing event:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error streaming response:', error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessage.id
            ? { ...msg, content: 'Sorry, there was an error processing your request.', isStreaming: false }
            : msg
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, [input, isStreaming]);

  useEffect(() => {
    const initialQuery = searchParams.get('q');
    if (initialQuery && !initialQuerySent.current) {
      initialQuerySent.current = true;
      handleSendMessage(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleNewChat = () => {
    setMessages([]);
    router.push('/');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen flex-col bg-white dark:bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 px-4 py-3">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <h1 className="text-2xl font-normal tracking-tight text-gray-900 dark:text-gray-100">perplexity</h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={handleNewChat}
              className="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 transition-all hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm"
            >
              <Plus className="h-4 w-4" />
              New Chat
            </button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <MessageList messages={messages} />
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-4">
        <div className="mx-auto max-w-4xl">
          <div className="relative flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a follow-up..."
              rows={1}
              className="max-h-32 min-h-[52px] flex-1 resize-none rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-4 py-3 pr-12 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 outline-none transition-all focus:border-gray-300 dark:focus:border-gray-600 focus:bg-white dark:focus:bg-gray-800 focus:shadow-sm"
              style={{ fieldSizing: 'content' } as any}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || isStreaming}
              className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#20808d] text-white transition-colors hover:bg-[#1a6b76] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}>
      <ChatContent />
    </Suspense>
  );
}
