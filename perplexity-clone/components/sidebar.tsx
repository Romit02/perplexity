'use client';

import { Plus, MessageSquare, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';

export function Sidebar() {
  const router = useRouter();

  const handleNewChat = () => {
    router.push('/');
  };

  return (
    <div className="flex h-screen w-64 flex-col border-r border-gray-800 bg-gray-950">
      {/* Header with Logo */}
      <div className="border-b border-gray-800 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Logo className="h-5 w-5" />
          <span className="text-lg font-normal tracking-tight text-gray-100">Perplexity</span>
        </div>
        <button
          onClick={handleNewChat}
          className="flex w-full items-center gap-3 rounded-lg border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-gray-100 transition-all hover:border-gray-600 hover:bg-gray-800"
        >
          <Plus className="h-4 w-4" />
          New Thread
        </button>
      </div>

      {/* Recent Chats */}
      <div className="flex-1 overflow-y-auto px-3">
        <div className="mb-4">
          <div className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
            Today
          </div>
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800">
              <MessageSquare className="h-4 w-4 text-gray-500" />
              <span className="flex-1 truncate text-left">Top 10 singers in 2025</span>
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
            Yesterday
          </div>
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800">
              <MessageSquare className="h-4 w-4 text-gray-500" />
              <span className="flex-1 truncate text-left">What is React?</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800">
              <MessageSquare className="h-4 w-4 text-gray-500" />
              <span className="flex-1 truncate text-left">Best practices for Next.js</span>
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
            Last 7 Days
          </div>
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800">
              <MessageSquare className="h-4 w-4 text-gray-500" />
              <span className="flex-1 truncate text-left">TypeScript tips</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800">
              <MessageSquare className="h-4 w-4 text-gray-500" />
              <span className="flex-1 truncate text-left">Tailwind CSS guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800">
          <Clock className="h-4 w-4 text-gray-500" />
          <span>History</span>
        </button>
      </div>
    </div>
  );
}
