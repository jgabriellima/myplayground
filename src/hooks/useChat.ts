import { useState, useCallback, useRef } from 'react';
import type { Message, ModelSettings, Tool } from '@/types';

interface UseChatOptions {
  apiKey: string;
  settings: ModelSettings;
  tools: Tool[];
  initialMessages?: Message[];
}

export function useChat({ apiKey, settings, tools, initialMessages = [] }: UseChatOptions) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const abortControllerRef = useRef<AbortController | null>(null);

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
    return newMessage;
  }, []);

  const updateMessage = useCallback((id: string, updates: Partial<Message>) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, ...updates } : msg))
    );
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setStreamingContent('');
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!apiKey) {
        throw new Error('API key is required');
      }

      // Add user message
      addMessage({ role: 'user', content });

      setIsLoading(true);
      setStreamingContent('');

      // Create abort controller for cancellation
      abortControllerRef.current = new AbortController();

      try {
        // Prepare messages for API
        const apiMessages = messages
          .filter((m) => m.role !== 'system')
          .map((m) => ({
            role: m.role,
            content: m.content,
          }));

        apiMessages.push({ role: 'user', content });

        // Add system message if exists
        const systemMessage = messages.find((m) => m.role === 'system');
        if (systemMessage) {
          apiMessages.unshift({
            role: 'system',
            content: systemMessage.content,
          });
        }

        // Prepare tools for API
        const enabledTools = tools
          .filter((t) => t.enabled)
          .map((t) => ({
            type: 'function' as const,
            function: {
              name: t.name,
              description: t.description,
              parameters: t.schema || {
                type: 'object',
                properties: {},
              },
            },
          }));

        const requestBody: any = {
          model: settings.model,
          messages: apiMessages,
          temperature: settings.temperature,
          top_p: settings.topP,
          stream: settings.streaming,
        };

        if (enabledTools.length > 0) {
          requestBody.tools = enabledTools;
        }

        const response = await fetch('https://api.moonshot.cn/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(requestBody),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error?.message || 'Failed to send message');
        }

        if (settings.streaming) {
          // Handle streaming response
          const reader = response.body?.getReader();
          const decoder = new TextDecoder();
          let fullContent = '';
          let toolCalls: any[] = [];

          if (reader) {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              const chunk = decoder.decode(value);
              const lines = chunk.split('\n');

              for (const line of lines) {
                if (line.startsWith('data: ')) {
                  const data = line.slice(6);
                  if (data === '[DONE]') continue;

                  try {
                    const parsed = JSON.parse(data);
                    const delta = parsed.choices?.[0]?.delta;

                    if (delta?.content) {
                      fullContent += delta.content;
                      setStreamingContent(fullContent);
                    }

                    if (delta?.tool_calls) {
                      toolCalls = [...toolCalls, ...delta.tool_calls];
                    }
                  } catch (e) {
                    // Ignore parse errors
                  }
                }
              }
            }
          }

          // Add assistant message after streaming
          const assistantMessage = addMessage({
            role: 'assistant',
            content: fullContent,
            toolCalls: toolCalls.map((tc) => ({
              id: tc.id || crypto.randomUUID(),
              name: tc.function?.name || '',
              arguments: tc.function?.arguments
                ? JSON.parse(tc.function.arguments)
                : {},
              status: 'pending',
            })),
            usage: {
              input: content.length,
              output: fullContent.length,
              total: content.length + fullContent.length,
            },
          });

          setStreamingContent('');
          return assistantMessage;
        } else {
          // Handle non-streaming response
          const data = await response.json();
          const choice = data.choices?.[0];
          const messageContent = choice?.message?.content || '';
          const apiToolCalls = choice?.message?.tool_calls || [];

          const assistantMessage = addMessage({
            role: 'assistant',
            content: messageContent,
            toolCalls: apiToolCalls.map((tc: any) => ({
              id: tc.id || crypto.randomUUID(),
              name: tc.function?.name || '',
              arguments: tc.function?.arguments
                ? JSON.parse(tc.function.arguments)
                : {},
              status: 'pending',
            })),
            usage: {
              input: data.usage?.prompt_tokens || content.length,
              output: data.usage?.completion_tokens || messageContent.length,
              total: data.usage?.total_tokens || content.length + messageContent.length,
            },
          });

          return assistantMessage;
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          console.log('Request cancelled');
          return null;
        }
        throw error;
      } finally {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
    },
    [apiKey, messages, settings, tools, addMessage]
  );

  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
      setStreamingContent('');
    }
  }, []);

  const setSystemMessage = useCallback(
    (content: string) => {
      const existingSystem = messages.find((m) => m.role === 'system');
      if (existingSystem) {
        updateMessage(existingSystem.id, { content });
      } else {
        addMessage({ role: 'system', content });
      }
    },
    [messages, addMessage, updateMessage]
  );

  return {
    messages,
    isLoading,
    streamingContent,
    addMessage,
    updateMessage,
    clearMessages,
    sendMessage,
    cancelRequest,
    setSystemMessage,
  };
}
