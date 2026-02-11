import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Sparkles,
  Code,
  MoreHorizontal,
  Trash2,
  Send,
  ListOrdered,
  Search,
  Paperclip,
  Loader2,
  Square,
  CheckCircle,
  XCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Edit3,
  Copy,
  RotateCcw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Message, ToolCall } from '@/types';

interface ChatAreaProps {
  messages: Message[];
  streamingContent: string;
  isLoading: boolean;
  model: string;
  onSendMessage: (content: string) => void;
  onClearChat: () => void;
  onShowShowcase: () => void;
  onCancelRequest: () => void;
}

// Simple code highlighting function for CSS
function highlightCode(text: string): string {
  return text
    .replace(/(\.[a-zA-Z-_]+)/g, '<span class="text-purple-600">$1</span>')
    .replace(/(\{|\})/g, '<span class="text-gray-800">$1</span>')
    .replace(/(:)/g, '<span class="text-gray-600">$1</span>')
    .replace(/(;)/g, '<span class="text-gray-600">$1</span>')
    .replace(/(\d+(?:px|em|rem|%|s|ms)?)/g, '<span class="text-orange-600">$1</span>')
    .replace(/(@keyframes|animation|grid-template-columns|padding|box-shadow)/g, '<span class="text-blue-600">$1</span>')
    .replace(/(rgba?\([^)]+\))/g, '<span class="text-green-600">$1</span>');
}

// Code Block Component - Collapsible
function CodeBlock({ code, language }: { code: string; language: string }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="my-4 rounded-lg overflow-hidden border border-gray-200">
      {/* Header - always visible, clickable to collapse */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-gray-100 px-4 py-2 text-xs text-gray-600 border-b border-gray-200 flex items-center justify-between hover:bg-gray-200 transition-colors"
      >
        <div className="flex items-center gap-2">
          {isExpanded ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
          <span>{language || 'code'}</span>
        </div>
        <div onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <Copy className="h-3 w-3" />
          </Button>
        </div>
      </button>

      {/* Code content - collapsible */}
      {isExpanded && (
        <pre className="bg-gray-50 p-4 overflow-x-auto">
          <code 
            className="text-sm font-mono text-gray-800"
            dangerouslySetInnerHTML={{ __html: highlightCode(code) }}
          />
        </pre>
      )}
    </div>
  );
}

// Tool Call Card Component
function ToolCallCard({ toolCall }: { toolCall: ToolCall }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="mt-3 border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-b border-gray-200">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm hover:text-gray-700"
        >
          <Code className="h-4 w-4 text-gray-500" />
          <span className="font-mono text-gray-700">{toolCall.name}</span>
          {toolCall.status === 'success' && (
            <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
              <CheckCircle className="h-3 w-3" />
              Success
            </span>
          )}
          {toolCall.status === 'error' && (
            <span className="flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
              <XCircle className="h-3 w-3" />
              Error
            </span>
          )}
          {toolCall.status === 'pending' && (
            <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              <Clock className="h-3 w-3" />
              Pending
            </span>
          )}
          {isExpanded ? (
            <ChevronUp className="h-3 w-3 text-gray-400" />
          ) : (
            <ChevronDown className="h-3 w-3 text-gray-400" />
          )}
        </button>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <Copy className="h-3 w-3 text-gray-400" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <RotateCcw className="h-3 w-3 text-gray-400" />
          </Button>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-3 space-y-3">
          {/* Function Name */}
          <div>
            <p className="text-xs text-gray-500 mb-1">Tool Call</p>
            <p className="text-sm font-mono text-gray-700">
              Function: <span className="text-purple-600">{toolCall.name}</span>
            </p>
          </div>

          {/* Arguments */}
          <div>
            <p className="text-xs text-gray-500 mb-1">Arguments:</p>
            <pre className="bg-gray-50 p-2 rounded text-xs font-mono text-gray-700 overflow-x-auto">
              {JSON.stringify(toolCall.arguments, null, 2)}
            </pre>
          </div>

          {/* Execution Result */}
          {toolCall.result && (
            <div>
              <p className="text-xs text-gray-500 mb-1">Execution Result</p>
              <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-green-500" />
                <pre className="bg-gray-50 p-2 pl-3 rounded text-xs font-mono text-gray-700 overflow-x-auto">
                  {typeof toolCall.result === 'object'
                    ? JSON.stringify(toolCall.result, null, 2)
                    : String(toolCall.result)}
                </pre>
              </div>
            </div>
          )}

          {/* Edit Tool Result Button */}
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" className="text-xs gap-1 text-gray-500">
              <Edit3 className="h-3 w-3" />
              Edit Tool Result
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ChatArea({
  messages,
  streamingContent,
  isLoading,
  model,
  onSendMessage,
  onClearChat,
  onShowShowcase,
  onCancelRequest,
}: ChatAreaProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  // Check if user is at bottom of scroll
  const checkIfAtBottom = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const threshold = 50; // pixels from bottom
      const isBottom = container.scrollHeight - container.scrollTop - container.clientHeight < threshold;
      setIsAtBottom(isBottom);
    }
  };

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (isAtBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, streamingContent, isAtBottom]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
      setIsAtBottom(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const totalInput = messages.reduce(
    (acc, m) => acc + (m.role === 'user' ? m.content.length : 0),
    0
  );
  const totalOutput = messages.reduce(
    (acc, m) => acc + (m.role === 'assistant' ? m.content.length : 0),
    0
  );

  // Render message content with code blocks
  const renderContent = (content: string) => {
    if (!content || content.trim() === '') {
      return <p className="text-gray-400 italic">No content</p>;
    }

    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const code = part.slice(3, -3).trim();
        const lines = code.split('\n');
        const language = lines[0].trim();
        const codeContent = lines.slice(1).join('\n');
        
        return (
          <CodeBlock 
            key={index} 
            code={codeContent || code} 
            language={language} 
          />
        );
      }
      
      return (
        <p key={index} className="whitespace-pre-wrap text-gray-900 leading-relaxed">
          {part}
        </p>
      );
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white overflow-hidden relative">
      {/* Chat Header */}
      <div className="h-14 border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <h2 className="font-medium text-sm font-ibm">{model}</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={onShowShowcase}
          >
            <Sparkles className="h-4 w-4" />
            Showcase
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Code className="h-4 w-4" />
            Code
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={onClearChat}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages Area - with proper scroll */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto p-4" 
        style={{ scrollBehavior: 'smooth' }}
        onScroll={checkIfAtBottom}
      >
        <div className="space-y-6 max-w-4xl mx-auto pb-20">
          {messages.length === 0 && !streamingContent && (
            <div className="text-center py-20">
              <h1 className="text-2xl font-semibold text-gray-900 mb-2 font-ibm">
                AI Playground
              </h1>
              <p className="text-gray-500">
                Start a conversation with the AI assistant
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className="group">
              {/* Role Label */}
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={cn(
                    'w-2 h-2 rounded-full',
                    message.role === 'user'
                      ? 'bg-green-500'
                      : message.role === 'assistant'
                      ? 'bg-purple-500'
                      : 'bg-blue-500'
                  )}
                />
                <span className="text-sm font-medium capitalize font-ibm">
                  {message.role}
                </span>
              </div>

              {/* Message Content */}
              <div className="pl-4">
                {message.role === 'user' ? (
                  <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                ) : (
                  <div className="text-gray-900">
                    {renderContent(message.content)}
                  </div>
                )}

                {/* Tool Calls */}
                {message.toolCalls && message.toolCalls.length > 0 && (
                  <div className="space-y-2">
                    {message.toolCalls.map((toolCall) => (
                      <ToolCallCard key={toolCall.id} toolCall={toolCall} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Streaming Content */}
          {streamingContent && (
            <div className="group">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <span className="text-sm font-medium font-ibm">Assistant</span>
              </div>
              <div className="pl-4">
                <div className="text-gray-900">
                  {renderContent(streamingContent)}
                  <span className="inline-block w-2 h-4 bg-blue-500 ml-1 animate-pulse" />
                </div>
              </div>
            </div>
          )}

          {/* Loading Indicator */}
          {isLoading && !streamingContent && (
            <div className="flex items-center gap-2 text-gray-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm font-ibm">Thinking...</span>
            </div>
          )}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Floating Token Stats - appears when at bottom */}
      {isAtBottom && (totalInput > 0 || totalOutput > 0) && (
        <div className="absolute bottom-[140px] left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-2 shadow-lg">
            <span className="flex items-center gap-1 text-xs text-emerald-600">
              <span className="w-3 h-3 border border-emerald-400 rounded-sm flex items-center justify-center text-[7px]">□</span>
              {(totalInput / 1000).toFixed(1)}K Input
            </span>
            <span className="w-px h-3 bg-gray-300" />
            <span className="flex items-center gap-1 text-xs text-blue-600">
              <span className="w-3 h-3 border border-blue-400 rounded-full flex items-center justify-center text-[7px]">⟳</span>
              {(totalOutput / 1000).toFixed(1)}K Output
            </span>
            <span className="w-px h-3 bg-gray-300" />
            <span className="flex items-center gap-1 text-xs text-purple-600">
              <span className="w-3 h-3 bg-purple-100 rounded-full flex items-center justify-center text-[7px]">Σ</span>
              {((totalInput + totalOutput) / 1000).toFixed(1)}K Total
            </span>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 flex-shrink-0 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Textarea
              placeholder="Ask a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="min-h-[100px] pr-24 resize-none font-ibm"
              disabled={isLoading}
            />
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                <ListOrdered className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                <Paperclip className="h-4 w-4" />
              </Button>
              {isLoading ? (
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-8 w-8"
                  onClick={onCancelRequest}
                >
                  <Square className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleSend}
                  disabled={!input.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center font-ibm">
            Press <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">↵</kbd> to send,{' '}
            <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">⇧↵</kbd> for new line
          </p>
        </div>
      </div>
    </div>
  );
}
