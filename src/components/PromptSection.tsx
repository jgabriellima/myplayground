import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Plus, MessageSquare, Bot, Trash2 } from 'lucide-react';
import type { Message } from '@/types';

interface PromptSectionProps {
  messages: Message[];
  onAddMessage: (role: 'system' | 'user' | 'assistant', content: string) => void;
  onUpdateMessage: (id: string, content: string) => void;
  onRemoveMessage: (id: string) => void;
}

export function PromptSection({
  messages,
  onAddMessage,
  onUpdateMessage,
  onRemoveMessage,
}: PromptSectionProps) {
  const [systemContent, setSystemContent] = useState('');
  const systemMessage = messages.find((m) => m.role === 'system');

  const handleSystemChange = (value: string) => {
    setSystemContent(value);
    if (systemMessage) {
      onUpdateMessage(systemMessage.id, value);
    } else {
      onAddMessage('system', value);
    }
  };

  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare className="h-4 w-4 text-gray-500" />
        <h3 className="font-medium text-sm">Prompt</h3>
      </div>
      
      <p className="text-xs text-gray-500 mb-3">
        These messages will be sent as context before each chat interaction
      </p>

      {/* System Message */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-sm font-medium">System</span>
        </div>
        <Textarea
          placeholder="Enter system prompt..."
          value={systemMessage?.content || systemContent}
          onChange={(e) => handleSystemChange(e.target.value)}
          className="min-h-[80px] text-sm resize-none"
        />
      </div>

      {/* Add Message Buttons */}
      <div className="flex gap-2 mt-3">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => onAddMessage('user', '')}
        >
          <Plus className="h-3 w-3 mr-1" />
          User
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => onAddMessage('assistant', '')}
        >
          <Plus className="h-3 w-3 mr-1" />
          Assistant
        </Button>
      </div>

      {/* Context Messages List */}
      <div className="mt-3 space-y-2">
        {messages
          .filter((m) => m.role !== 'system')
          .map((message) => (
            <div
              key={message.id}
              className="border rounded-lg p-2 bg-gray-50 group"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  {message.role === 'user' ? (
                    <MessageSquare className="h-3 w-3 text-gray-500" />
                  ) : (
                    <Bot className="h-3 w-3 text-gray-500" />
                  )}
                  <span className="text-xs font-medium capitalize">
                    {message.role}
                  </span>
                </div>
                <button
                  onClick={() => onRemoveMessage(message.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-3 w-3 text-red-500" />
                </button>
              </div>
              <Textarea
                value={message.content}
                onChange={(e) => onUpdateMessage(message.id, e.target.value)}
                className="min-h-[60px] text-xs resize-none bg-white"
                placeholder={`Enter ${message.role} message...`}
              />
            </div>
          ))}
      </div>
    </div>
  );
}
