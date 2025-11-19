import { Message } from '@/types/chat';
import { Loader2 } from 'lucide-react';
import { Logo } from '@/components/logo';

interface AssistantMessageProps {
  message: Message;
}

function formatMarkdown(content: string): string {
  let html = content;
  
  // Convert markdown tables to HTML
  const tableRegex = /\|(.+)\|\n\|[-:\s|]+\|\n((?:\|.+\|\n?)+)/g;
  html = html.replace(tableRegex, (match, header, rows) => {
    const headers = header.split('|').filter((h: string) => h.trim()).map((h: string) => `<th>${h.trim()}</th>`).join('');
    const rowsHtml = rows.trim().split('\n').map((row: string) => {
      const cells = row.split('|').filter((c: string) => c.trim()).map((c: string) => `<td>${c.trim()}</td>`).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    return `<table><thead><tr>${headers}</tr></thead><tbody>${rowsHtml}</tbody></table>`;
  });
  
  // Bold text
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Paragraphs
  html = html.replace(/\n\n/g, '</p><p>');
  html = `<p>${html}</p>`;
  
  // Line breaks
  html = html.replace(/\n/g, '<br/>');
  
  // Links
  html = html.replace(/\[(\d+)\]/g, '<sup class="text-[#20808d] text-xs">[$1]</sup>');
  
  return html;
}

export function AssistantMessage({ message }: AssistantMessageProps) {
  return (
    <div className="flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center">
        {message.isStreaming ? (
          <Logo className="h-8 w-8" animate />
        ) : (
          <Logo className="h-8 w-8" />
        )}
      </div>
      <div className="flex-1">
        {/* Plan Status - hide when content is shown */}
        {message.plan && message.plan.length > 0 && !message.content && (
          <div className="mb-4 space-y-2">
            {message.plan.map((status, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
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
        {message.sources && message.sources.length > 0 && !message.content && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Loader2 className="h-4 w-4 animate-spin text-[#20808d]" />
              <span className="text-sm text-gray-600">Reading {message.sources.length} sources...</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, idx) => (
                <a
                  key={idx}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-700 transition-colors hover:border-gray-400 hover:bg-gray-50"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#20808d]" />
                  <span className="max-w-[200px] truncate">
                    {new URL(source.url).hostname.replace('www.', '')}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Loading indicator when streaming but no content yet */}
        {message.isStreaming && !message.content && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Loader2 className="h-4 w-4 animate-spin text-[#20808d]" />
            <span>
              {message.plan && message.plan.length > 0 
                ? message.plan[message.plan.length - 1]
                : 'Thinking...'}
            </span>
          </div>
        )}

        {/* Answer Content */}
        {message.content && (
          <div className="prose prose-invert max-w-none">
            <div 
              className="text-gray-900 leading-relaxed [&>p]:mb-4 [&>table]:my-4 [&>table]:border-collapse [&>table]:w-full [&>table>thead>tr]:border-b [&>table>thead>tr]:border-gray-300 [&>table>thead>tr>th]:px-4 [&>table>thead>tr>th]:py-2 [&>table>thead>tr>th]:text-left [&>table>thead>tr>th]:font-medium [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-gray-200 [&>table>tbody>tr>td]:px-4 [&>table>tbody>tr>td]:py-2"
              dangerouslySetInnerHTML={{ 
                __html: formatMarkdown(message.content)
              }}
            />
          </div>
        )}

        {/* Citations */}
        {message.citations && message.citations.length > 0 && !message.isStreaming && (
          <div className="mt-6 pt-4">
            <div className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wider">Sources</div>
            <div className="grid grid-cols-1 gap-2">
              {message.citations.map((citation, idx) => (
                <a
                  key={idx}
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3 transition-colors hover:border-gray-300 hover:bg-gray-100"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-gray-200 text-xs font-medium text-gray-600">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-gray-900 mb-0.5 line-clamp-1">
                      {citation.title}
                    </div>
                    <div className="text-xs text-gray-600 line-clamp-2 mb-1">
                      {citation.snippet}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {new URL(citation.url).hostname}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
