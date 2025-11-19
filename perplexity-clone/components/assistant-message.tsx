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
        {/* Plan Status */}
        {message.plan && message.plan.length > 0 && (
          <div className="mb-4 space-y-2">
            {message.plan.map((status, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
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
              <span className="text-sm text-gray-400">Reading {message.sources.length} sources...</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, idx) => (
                <a
                  key={idx}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-700 bg-gray-900 px-3 py-1.5 text-xs text-gray-300 transition-colors hover:border-gray-600 hover:bg-gray-800"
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

        {/* Answer Content */}
        {message.content && (
          <div className="prose prose-invert max-w-none">
            <div 
              className="text-gray-100 leading-relaxed [&>p]:mb-4 [&>table]:my-4 [&>table]:border-collapse [&>table]:w-full [&>table>thead>tr]:border-b [&>table>thead>tr]:border-gray-700 [&>table>thead>tr>th]:px-4 [&>table>thead>tr>th]:py-2 [&>table>thead>tr>th]:text-left [&>table>thead>tr>th]:font-medium [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-gray-800 [&>table>tbody>tr>td]:px-4 [&>table>tbody>tr>td]:py-2"
              dangerouslySetInnerHTML={{ 
                __html: formatMarkdown(message.content)
              }}
            />
          </div>
        )}

        {/* Citations */}
        {message.citations && message.citations.length > 0 && !message.isStreaming && (
          <div className="mt-6 pt-4">
            <div className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-wider">Sources</div>
            <div className="grid grid-cols-1 gap-2">
              {message.citations.map((citation, idx) => (
                <a
                  key={idx}
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-lg border border-gray-800 bg-gray-900/50 p-3 transition-colors hover:border-gray-700 hover:bg-gray-900"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-gray-800 text-xs font-medium text-gray-400">
                    {idx + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-gray-200 mb-0.5 truncate">
                      {citation.title}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {new URL(citation.url).hostname.replace('www.', '')}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {message.isStreaming && !message.content && !message.plan?.length && !message.sources?.length && (
          <div className="flex items-center gap-2 text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm">Thinking...</span>
          </div>
        )}
      </div>
    </div>
  );
}
