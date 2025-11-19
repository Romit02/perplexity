export interface StreamPlan {
  type: 'plan';
  status: string;
}

export interface StreamSource {
  type: 'sources';
  url?: string;
  urls?: string[];
  status: 'crawling' | 'completed' | 'complete';
}

export interface StreamAnswer {
  type: 'answer';
  content: string;
  citations?: Array<{
    title: string;
    url: string;
    snippet: string;
  }>;
}

export interface StreamCitation {
  type: 'citations';
  citations: Array<{
    title: string;
    url: string;
    snippet: string;
  }>;
}

export type StreamEvent = StreamPlan | StreamSource | StreamAnswer | StreamCitation;

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  plan?: string[];
  sources?: Array<{ url: string; status: string }>;
  citations?: Array<{ title: string; url: string; snippet: string }>;
  isStreaming?: boolean;
}
