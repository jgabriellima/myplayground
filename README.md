# MyPlayground — AI Playground

A web-based AI Playground interface for interacting with LLMs, managing tools, and experimenting with prompts — inspired by platforms like OpenAI Playground and Kimi Playground.

![AI Playground Screenshot](docs/screenshot.png)

## Features

- **Chat Interface** — Conversational UI with streaming responses, tool call visualization, and token usage tracking
- **Model Configuration** — Adjustable temperature, top-p, streaming toggle, and model selection
- **System & Context Prompts** — Add system, user, and assistant messages to shape model behavior
- **Tool Management** — Built-in tools, custom JavaScript/Python functions, and toggle controls
- **MCP Integration** — Connect to Model Context Protocol servers for extended tool capabilities
- **Showcase Templates** — Pre-built prompt templates organized by category (development, AI tools)
- **API Key Management** — Configure and persist API credentials securely in the browser

## Tech Stack

| Layer        | Technology                                  |
| ------------ | ------------------------------------------- |
| Framework    | React 19 + TypeScript 5.9                   |
| Build        | Vite 7                                      |
| Styling      | Tailwind CSS 3 + tailwindcss-animate        |
| UI Library   | shadcn/ui (Radix primitives + CVA)          |
| Forms        | React Hook Form + Zod validation            |
| Charts       | Recharts                                    |
| Toasts       | Sonner                                      |
| Drawer       | Vaul                                        |

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui primitives (50+ components)
│   ├── AddToolsModal    # Custom function & tool management
│   ├── ChatArea         # Main chat interface
│   ├── Header           # Top bar with API key controls
│   ├── MCPSection       # MCP server connections
│   ├── ModelSection     # Model & parameter configuration
│   ├── NotificationBanner
│   ├── PromptSection    # System/context prompt editor
│   ├── ShowcaseModal    # Template gallery
│   └── ToolsSection     # Tool toggles
├── hooks/
│   ├── useChat          # Chat state, messaging, streaming
│   ├── useSettings      # Model config, API keys, templates
│   ├── useTools         # Tool registry & custom functions
│   └── use-mobile       # Responsive breakpoint detection
├── types/               # TypeScript interfaces
├── lib/utils            # Utility functions (cn, etc.)
├── App.tsx              # Root layout & state orchestration
└── main.tsx             # Entry point
```

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9 (or pnpm/yarn)

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type-check + build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## License

Private project — not licensed for redistribution.
