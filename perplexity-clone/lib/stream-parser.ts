import { StreamEvent } from '@/types/chat';

export function parseStreamResponse(data: string): StreamEvent {
  try {
    const parsed = JSON.parse(data);

    if (parsed.type === 'plan') {
      return {
        type: 'plan',
        status: parsed.status,
      };
    }

    if (parsed.type === 'sources') {
      return {
        type: 'sources',
        url: parsed.url,
        status: parsed.status,
      };
    }

    if (parsed.type === 'answer') {
      return {
        type: 'answer',
        content: parsed.content,
      };
    }

    if (parsed.type === 'citations') {
      return {
        type: 'citations',
        citations: parsed.citations,
      };
    }

    throw new Error('Unknown event type');
  } catch (error) {
    throw new Error(`Failed to parse stream response: ${error}`);
  }
}
