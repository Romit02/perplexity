import { Message } from '@/types/chat';
import { Loader2 } from 'lucide-react';

interface AssistantMessageProps {
  message: Message;
}

export function AssistantMessage({ message }: AssistantMessageProps) {
  return (
    <div className="flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#20808d]">
        <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
        </svg>
      </div>
      <div className="flex-1">
        {/* Plan Status */}
        {message.plan && message.plan.length > 0 && (
          <div className="mb-4 space-y-2">
            {message.plan.map((status, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                {message.isStreaming && idx === message.plan!.length - 1 ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                )}
                <span>{status}</span>
              </div>
            ))}
          </div>
        )}

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className="mb-4">
            <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sources</div>
            <div className="space-y-2">
              {message.sources.map((source, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  {source.status === 'crawling' ? (
                    <Loader2 className="h-3 w-3 animate-spin text-[#20808d]" />
                  ) : (
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                  )}
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#20808d] hover:underline truncate"
                  >
                    {source.url}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Answer Content */}
        {message.content && (
          <div className="prose prose-sm max-w-none">
            <div className="text-gray-900 dark:text-gray-100 leading-relaxed whitespace-pre-wrap">
              {message.content}
              {message.isStreaming && (
                <span className="inline-block h-4 w-0.5 animate-pulse bg-gray-900 dark:bg-gray-100 ml-0.5" />
              )}
            </div>
          </div>
        )}

        {/* Citations */}
        {message.citations && message.citations.length > 0 && (
          <div className="mt-6 border-t border-gray-200 dark:border-gray-800 pt-4">
            <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Sources</div>
            <div className="space-y-3">
              {message.citations.map((citation, idx) => (
                <a
                  key={idx}
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 transition-all hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm"
                >
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                    {citation.title}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 truncate">
                    {citation.url}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                    {citation.snippet}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {message.isStreaming && !message.content && !message.plan?.length && !message.sources?.length && (
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm">Thinking...</span>
          </div>
        )}
      </div>
    </div>
  );
}
