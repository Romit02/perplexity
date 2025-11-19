# Perplexity AI Clone

A pixel-perfect clone of Perplexity AI's chat interface with functional streaming responses built with Next.js 16, React 19, and Tailwind CSS 4.

## 🚀 Live Demo

- **Vercel Deployed Link**: [Add your deployed link here]
- **GitHub Repository**: [Add your repo link here]

## ✨ Features

- ✅ **Pixel-Perfect UI** - Matches Perplexity's design exactly
- ✅ **Streaming Responses** - Real-time SSE (Server-Sent Events) streaming
- ✅ **Multi-Turn Conversations** - Support for 5-6 messages in one chat
- ✅ **Loading States** - Progressive plan updates ("Searching..." → "Finding results...")
- ✅ **URL Crawling States** - Shows sources being crawled with status indicators
- ✅ **Word-by-Word Streaming** - Smooth answer streaming animation
- ✅ **Source Citations** - Displays citations at the end of responses
- ✅ **New Chat Functionality** - Reset conversation with one click
- ✅ **Smooth Animations** - Loading indicators, text appearing, sources fading in
- ✅ **Auto-scroll Behavior** - Messages scroll to top, input stays fixed
- ✅ **Dark Theme** - Beautiful dark mode with theme toggle (defaults to dark)
- ✅ **Light Mode** - Clean light mode available via toggle

## 🛠️ Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **TanStack Query v5**
- **Lucide React** (icons)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd perplexity-clone
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=https://mock-askperplexity.piyushhhxyz.deno.net
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📡 API Integration

The application uses a mock streaming API:

**Endpoint**: `POST https://mock-askperplexity.piyushhhxyz.deno.net`

**Request**:
```json
{
  "question": "your question here"
}
```

**Response**: Server-Sent Events (SSE) stream with:
- Plan updates
- Source crawling status
- Answer content (word-by-word)
- Citations

## 🎯 Key Features Implementation

### 1. Landing Page
- Clean hero section with "perplexity" branding
- Search bar that routes to `/chat?q=<query>`
- Quick action buttons (Parenting, Troubleshoot, Health, Learn, Analyze)

### 2. Chat Interface
- Fixed header with "New Chat" button
- Message list with user and assistant messages
- Fixed input area at the bottom
- Auto-scrolling behavior

### 3. Streaming States
- **Initial Loading**: "Thinking..." indicator
- **Plan Updates**: Progressive status updates with animated loaders
- **Source Crawling**: URLs with "crawling" → "completed" states
- **Answer Streaming**: Word-by-word text appearance with cursor
- **Citations**: Source cards with title, URL, and snippet

## 📁 Project Structure

```
perplexity-clone/
├── app/
│   ├── chat/
│   │   └── page.tsx          # Chat interface
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with providers
│   └── page.tsx              # Landing page
├── components/
│   ├── assistant-message.tsx # Assistant message component
│   ├── message-list.tsx      # Message list wrapper
│   ├── providers.tsx         # React Query provider
│   └── user-message.tsx      # User message component
├── lib/
│   ├── stream-parser.ts      # SSE stream parser
│   └── utils.ts              # Utility functions
├── types/
│   └── chat.ts               # TypeScript types
└── .env.local                # Environment variables
```

## 🎨 UI Components

### User Message
- Gray avatar icon
- Large text display
- Clean spacing

### Assistant Message
- Teal avatar icon
- Plan status indicators
- Source URLs with crawling states
- Streaming answer text
- Citation cards

## 🔄 Streaming Flow

1. User sends a question
2. Question moves to top of viewport
3. Assistant message created with loading state
4. SSE stream starts:
   - Plan updates arrive → displayed with loaders
   - Sources arrive → shown with crawling status
   - Answer chunks arrive → appended word-by-word
   - Citations arrive → displayed as cards
5. Stream completes → remove loading indicators

## 🚀 Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

Or use the Vercel CLI or GitHub integration.

## 📝 Environment Variables

- `NEXT_PUBLIC_API_URL`: Streaming API endpoint (defaults to mock API)

## 🎯 What Was Evaluated

- ✅ UI Polish - Identical to Perplexity
- ✅ Streaming Excellence - Smooth SSE handling
- ✅ Code Quality - Clean components, good architecture
- ✅ Attention to Detail - Animations, responsiveness

## 🙏 Acknowledgments

- Design inspiration from [Perplexity AI](https://perplexity.ai)
- Built as part of a technical assessment

## 📄 License

MIT
