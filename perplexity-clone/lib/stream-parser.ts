import { StreamEvent } from '@/types/chat';

export function parseStreamResponse(data: string): StreamEvent | null {
  try {
    const parsed = JSON.parse(data);

    // Handle the actual API format with nested text field
    if (parsed.text) {
      try {
        const textData = JSON.parse(parsed.text);
        
        // Handle array of steps
        if (Array.isArray(textData)) {
          for (const step of textData) {
            if (step.step_type === 'FINAL' && step.content?.answer) {
              // Parse the nested JSON string
              const answerData = typeof step.content.answer === 'string' 
                ? JSON.parse(step.content.answer) 
                : step.content.answer;
              
              return {
                type: 'answer',
                content: answerData.answer || '',
              };
            }
          }
        }
      } catch (e) {
        // If text is not JSON, just use it as content
        return {
          type: 'answer',
          content: parsed.text,
        };
      }
    }

    // Handle different event types (fallback for other APIs)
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

    // Skip unknown events silently
    return null;
  } catch (error) {
    // Skip parse errors silently
    return null;
  }
}
