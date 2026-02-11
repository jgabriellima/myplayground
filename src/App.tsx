import { useState, useCallback } from 'react';
import { Toaster, toast } from 'sonner';
import { Header } from '@/components/Header';
import { NotificationBanner } from '@/components/NotificationBanner';
import { PromptSection } from '@/components/PromptSection';
import { ModelSection } from '@/components/ModelSection';
import { ToolsSection } from '@/components/ToolsSection';
import { MCPSection } from '@/components/MCPSection';
import { ChatArea } from '@/components/ChatArea';
import { AddToolsModal } from '@/components/AddToolsModal';
import { ShowcaseModal } from '@/components/ShowcaseModal';
import { useChat } from '@/hooks/useChat';
import { useTools } from '@/hooks/useTools';
import { useSettings } from '@/hooks/useSettings';
import type { ShowcaseTemplate, Message } from '@/types';
import './App.css';

// Mock messages for demonstration
const mockMessages: Message[] = [
  {
    id: '1',
    role: 'user',
    content: 'Please check today\'s date, search for the latest AI news, and then create a beautiful report page in HTML format.',
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: '2',
    role: 'assistant',
    content: "I'll help you check today's date, search for the latest AI news, and then create a beautiful HTML report page.",
    timestamp: new Date(Date.now() - 55000),
    toolCalls: [
      {
        id: 'call_1',
        name: 'date',
        arguments: { operation: 'time' },
        result: { datetime: '2025-07-16 10:44:15' },
        status: 'success',
      },
    ],
    usage: {
      input: 5234,
      output: 3120,
      total: 8354,
    },
  },
  {
    id: '3',
    role: 'assistant',
    content: "Now I'll search for today's AI news...",
    timestamp: new Date(Date.now() - 30000),
    toolCalls: [
      {
        id: 'call_2',
        name: 'web_search',
        arguments: { query: 'latest AI news today artificial intelligence' },
        result: { results: 10 },
        status: 'success',
      },
    ],
    usage: {
      input: 3120,
      output: 156,
      total: 3276,
    },
  },
  {
    id: '4',
    role: 'assistant',
    content: `Here's a beautiful HTML report page with today's AI news:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI News Report - July 16, 2025</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 40px 20px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .header {
            text-align: center;
            color: white;
            margin-bottom: 40px;
        }
        
        .header h1 {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 10px;
        }
        
        .header .date {
            font-size: 1.2rem;
            opacity: 0.9;
        }
        
        .news-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 24px;
        }
        
        .news-card {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.1);
            transition: transform 0.3s ease;
        }
        
        .news-card:hover {
            transform: translateY(-5px);
        }
        
        .tag {
            display: inline-block;
            padding: 6px 12px;
            background: #e0e7ff;
            color: #4f46e5;
            border-radius: 20px;
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: uppercase;
            margin-bottom: 12px;
        }
        
        .news-card h3 {
            font-size: 1.25rem;
            color: #1f2937;
            margin-bottom: 12px;
            line-height: 1.4;
        }
        
        .news-card p {
            color: #6b7280;
            line-height: 1.6;
            margin-bottom: 16px;
        }
        
        .read-more {
            color: #4f46e5;
            text-decoration: none;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        
        .pulse {
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(102, 126, 234, 0); }
            100% { box-shadow: 0 0 0 0 rgba(102, 126, 234, 0); }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🤖 AI Daily Report</h1>
            <p class="date">July 16, 2025</p>
        </div>
        
        <div class="news-grid">
            <div class="news-card pulse">
                <span class="tag">Breaking</span>
                <h3>OpenAI Announces GPT-5 with Revolutionary Multimodal Capabilities</h3>
                <p>The latest model demonstrates unprecedented understanding across text, images, audio, and video formats...</p>
                <a href="#" class="read-more">Read more →</a>
            </div>
            
            <div class="news-card">
                <span class="tag">Research</span>
                <h3>Google DeepMind Achieves New Benchmark in Protein Folding</h3>
                <p>AlphaFold 3 now predicts molecular interactions with 99.7% accuracy, opening new possibilities...</p>
                <a href="#" class="read-more">Read more →</a>
            </div>
            
            <div class="news-card">
                <span class="tag">Industry</span>
                <h3>Microsoft Integrates Copilot Across Entire Office Suite</h3>
                <p>New AI-powered features coming to Word, Excel, PowerPoint and Teams next month...</p>
                <a href="#" class="read-more">Read more →</a>
            </div>
        </div>
    </div>
</body>
</html>
\`\`\`

This report features:
- ✅ Modern gradient background
- ✅ Responsive grid layout
- ✅ Hover animations
- ✅ Clean typography
- ✅ Color-coded tags
- ✅ Pulse animation on featured article`,
    timestamp: new Date(Date.now() - 10000),
    usage: {
      input: 3276,
      output: 2154,
      total: 5430,
    },
  },
];

function App() {
  // Settings hook
  const {
    settings,
    apiConfig,
    isApiKeySet,
    availableModels,
    showcaseTemplates,
    updateSettings,
    setApiKey,
    clearApiKey,
  } = useSettings();

  // Tools hook
  const {
    tools,
    customFunctions,
    mcpServers,
    enabledTools,
    toggleTool,
    addCustomFunction,
    removeCustomFunction,
    testCustomFunction,
  } = useTools();

  // Chat hook with mock messages
  const {
    messages,
    isLoading,
    streamingContent,
    addMessage,
    updateMessage,
    clearMessages,
    sendMessage,
    cancelRequest,
    setSystemMessage,
  } = useChat({
    apiKey: apiConfig.apiKey,
    settings,
    tools: enabledTools,
    initialMessages: mockMessages,
  });

  // Modal states
  const [isToolsModalOpen, setIsToolsModalOpen] = useState(false);
  const [isShowcaseModalOpen, setIsShowcaseModalOpen] = useState(false);

  // Handlers
  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!isApiKeySet) {
        toast.error('Please set your API key first');
        return;
      }

      try {
        await sendMessage(content);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Failed to send message'
        );
      }
    },
    [isApiKeySet, sendMessage]
  );

  const handleAddContextMessage = useCallback(
    (role: 'system' | 'user' | 'assistant', content: string) => {
      if (role === 'system') {
        setSystemMessage(content);
      } else {
        addMessage({ role, content });
      }
    },
    [addMessage, setSystemMessage]
  );

  const handleUpdateContextMessage = useCallback(
    (id: string, content: string) => {
      updateMessage(id, { content });
    },
    [updateMessage]
  );

  const handleRemoveContextMessage = useCallback(
    (id: string) => {
      const message = messages.find((m) => m.id === id);
      if (message && message.role !== 'system') {
        const newMessages = messages.filter((m) => m.id !== id);
        clearMessages();
        newMessages.forEach((m) => addMessage({ role: m.role, content: m.content }));
      }
    },
    [messages, clearMessages, addMessage]
  );

  const handleSelectTemplate = useCallback(
    (template: ShowcaseTemplate) => {
      if (template.systemPrompt) {
        setSystemMessage(template.systemPrompt);
      }
      if (template.userPrompt) {
        handleSendMessage(template.userPrompt);
      }
      setIsShowcaseModalOpen(false);
      toast.success(`Template "${template.title}" applied`);
    },
    [setSystemMessage, handleSendMessage]
  );

  const handleTestCustomFunction = useCallback(
    async (funcId: string, input: Record<string, any>) => {
      try {
        const result = await testCustomFunction(funcId, input);
        if (result?.success) {
          toast.success('Function test passed');
        } else if (result && 'error' in result) {
          toast.error(result.error || 'Function test failed');
        } else {
          toast.error('Function test failed');
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Function test failed'
        );
      }
    },
    [testCustomFunction]
  );

  return (
    <div className="h-screen flex flex-col bg-white">
      <Toaster position="top-right" />

      {/* Header */}
      <Header
        isApiKeySet={isApiKeySet}
        onSetApiKey={setApiKey}
        onClearApiKey={clearApiKey}
      />

      {/* Notification Banner */}
      <NotificationBanner />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-gray-200 bg-white overflow-y-auto flex-shrink-0">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
              <h1 className="font-semibold">AI Playground</h1>
            </div>
          </div>

          <PromptSection
            messages={messages}
            onAddMessage={handleAddContextMessage}
            onUpdateMessage={handleUpdateContextMessage}
            onRemoveMessage={handleRemoveContextMessage}
          />

          <ModelSection
            settings={settings}
            availableModels={availableModels}
            onUpdateSettings={updateSettings}
          />

          <ToolsSection
            tools={tools}
            onToggleTool={toggleTool}
            onAddTool={() => setIsToolsModalOpen(true)}
          />

          <MCPSection
            servers={mcpServers}
            onManageServers={() => toast.info('MCP Server management coming soon')}
          />
        </div>

        {/* Chat Area */}
        <ChatArea
          messages={messages}
          streamingContent={streamingContent}
          isLoading={isLoading}
          model={settings.model}
          onSendMessage={handleSendMessage}
          onClearChat={clearMessages}
          onShowShowcase={() => setIsShowcaseModalOpen(true)}
          onCancelRequest={cancelRequest}
        />
      </div>

      {/* Modals */}
      <AddToolsModal
        open={isToolsModalOpen}
        onOpenChange={setIsToolsModalOpen}
        tools={tools}
        customFunctions={customFunctions}
        onToggleTool={toggleTool}
        onAddCustomFunction={addCustomFunction}
        onRemoveCustomFunction={removeCustomFunction}
        onTestCustomFunction={handleTestCustomFunction}
      />

      <ShowcaseModal
        open={isShowcaseModalOpen}
        onOpenChange={setIsShowcaseModalOpen}
        templates={showcaseTemplates}
        onSelectTemplate={handleSelectTemplate}
      />
    </div>
  );
}

export default App;
