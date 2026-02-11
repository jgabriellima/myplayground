// Types for AI Playground

export interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp: Date;
  toolCalls?: ToolCall[];
  usage?: TokenUsage;
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, any>;
  result?: any;
  status: 'pending' | 'success' | 'error';
}

export interface TokenUsage {
  input: number;
  output: number;
  total: number;
}

export interface ModelSettings {
  model: string;
  temperature: number;
  topP: number;
  streaming: boolean;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  type: 'built-in' | 'custom' | 'mcp';
  schema?: Record<string, any>;
  implementation?: string;
}

export interface CustomFunction {
  id: string;
  name: string;
  description: string;
  parametersSchema: Record<string, any>;
  code: string;
  language: 'javascript' | 'python';
  testResult?: {
    success: boolean;
    output?: any;
    error?: string;
  };
}

export interface MCPServer {
  id: string;
  name: string;
  url: string;
  status: 'connected' | 'disconnected' | 'error';
  tools: Tool[];
}

export interface ShowcaseTemplate {
  id: string;
  title: string;
  description: string;
  category: 'all' | 'development' | 'ai-tools';
  tags: string[];
  systemPrompt?: string;
  userPrompt?: string;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  settings: ModelSettings;
  tools: Tool[];
  createdAt: Date;
  updatedAt: Date;
}

export interface APIConfig {
  apiKey: string;
  baseUrl: string;
}
