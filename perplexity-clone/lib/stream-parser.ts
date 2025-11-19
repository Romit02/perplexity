import { StreamEvent } from '@/types/chat';

export function parseStreamResponse(data: string): StreamEvent | null {
  try {
    const parsed = JSON.parse(data);
    console.log('Parsed data:', parsed); // Debug

    // Handle the actual API format with nested text field
    if (parsed.text) {
      console.log('Found text field:', parsed.text); // Debug
      try {
        const textData = JSON.parse(parsed.text);
        console.log('Parsed text data:', textData); // Debug
        
        // Handle array of steps
        if (Array.isArray(textData)) {
          console.log('Text data is array with length:', textData.length); // Debug
          
          // Process FINAL step first (highest priority - the actual answer)
          const finalStep = textData.find(step => step.step_type === 'FINAL');
          if (finalStep && finalStep.content?.answer) {
            console.log('Found FINAL step with answer'); // Debug
            // Parse the nested JSON string
            const answerData = typeof finalStep.content.answer === 'string' 
              ? JSON.parse(finalStep.content.answer) 
              : finalStep.content.answer;
            
            console.log('Answer data:', answerData); // Debug
            
            // Extract web results for citations
            const webResults = answerData.web_results || [];
            
            const result = {
              type: 'answer' as const,
              content: answerData.answer || '',
              citations: webResults.slice(0, 5).map((r: any, idx: number) => ({
                title: r.name || r.title || 'Source',
                url: r.url,
                snippet: r.snippet || r.description || '',
              })),
            };
            
            console.log('Returning answer event:', result); // Debug
            return result;
          }
          
          // Then check for SEARCH_RESULTS (sources)
          const searchResultsStep = textData.find(step => step.step_type === 'SEARCH_RESULTS');
          if (searchResultsStep && searchResultsStep.content?.web_results) {
            const urls = searchResultsStep.content.web_results.slice(0, 3).map((r: any) => r.url);
            return {
              type: 'sources',
              urls: urls,
              status: 'complete',
            };
          }
          
          // Then check for SEARCH_WEB
          const searchWebStep = textData.find(step => step.step_type === 'SEARCH_WEB');
          if (searchWebStep) {
            return {
              type: 'plan',
              status: 'Searching the web...',
            };
          }
          
          // Finally check for INITIAL_QUERY
          const initialQueryStep = textData.find(step => step.step_type === 'INITIAL_QUERY');
          if (initialQueryStep) {
            return {
              type: 'plan',
              status: 'Understanding your question...',
            };
          }
        }
      } catch (e) {
        console.error('Error parsing text field:', e); // Debug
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
