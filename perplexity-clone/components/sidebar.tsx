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
    <div className="flex h-screen w-64 flex-col border-r border-gray-200 bg-gray-50">
      {/* Header with Logo */}
      <div className="border-b border-gray-200 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Logo className="h-5 w-5" />
          <span className="text-lg font-normal tracking-tight text-gray-900">Perplexity</span>
        </div>
        <button
          onClick={handleNewChat}
          className="flex w-full items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 transition-all hover:border-gray-400 hover:bg-gray-100"
        >
          <Plus className="h-4 w-4" />
          New Thread
        </button>
      </div>

      {/* Recent Chats */}
      <div className="flex-1 overflow-y-auto px-3">
        <div className="mb-4">
          <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Today
          </div>
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              <span className="flex-1 truncate text-left">Top 10 singers in 2025</span>
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Yesterday
          </div>
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              <span className="flex-1 truncate text-left">What is React?</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              <span className="flex-1 truncate text-left">Best practices for Next.js</span>
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Last 7 Days
          </div>
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              <span className="flex-1 truncate text-left">TypeScript tips</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100">
              <MessageSquare className="h-4 w-4 text-gray-400" />
              <span className="flex-1 truncate text-left">Tailwind CSS guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>History</span>
        </button>
      </div>
    </div>
  );
}
