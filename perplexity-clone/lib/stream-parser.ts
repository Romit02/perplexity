import { StreamEvent } from '@/types/chat';

export function parseStreamResponse(data: string): StreamEvent | null {
  try {
    const parsed = JSON.parse(data);

    // Handle different event types
    if (parsed.event === 'plan' || parsed.type === 'plan') {
      return {
        type: 'plan',
        status: parsed.status || parsed.data || parsed.message || '',
      };
    }

    if (parsed.event === 'sources' || parsed.type === 'sources') {
      return {
        type: 'sources',
        url: parsed.url || parsed.data || '',
        status: parsed.status || 'crawling',
      };
    }

    if (parsed.event === 'answer' || parsed.type === 'answer') {
      return {
        type: 'answer',
        content: parsed.content || parsed.data || parsed.message || '',
      };
    }

    if (parsed.event === 'citations' || parsed.type === 'citations') {
      return {
        type: 'citations',
        citations: parsed.citations || parsed.data || [],
      };
    }

    // If no type matches, log and skip
    console.warn('Unknown event type:', parsed);
    return null;
  } catch (error) {
    console.error('Parse error:', error, 'Data:', data);
    // Return null instead of throwing
    return null;
  }
}
