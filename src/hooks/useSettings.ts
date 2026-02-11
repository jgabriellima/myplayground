import { useState, useCallback, useEffect } from 'react';
import type { ModelSettings, APIConfig, ShowcaseTemplate } from '@/types';

const defaultSettings: ModelSettings = {
  model: 'kimi-k2-0905-preview',
  temperature: 0.6,
  topP: 1,
  streaming: true,
};

const availableModels = [
  'kimi-k2-0905-preview',
  'kimi-k1.5',
  'kimi-k1',
  'kimi-moonshot-v1-8k',
  'kimi-moonshot-v1-32k',
  'kimi-moonshot-v1-128k',
];

const showcaseTemplates: ShowcaseTemplate[] = [
  {
    id: 'today-news',
    title: 'Today News Reports',
    description: 'The model uses a tool to search for today\'s news information and organizes it into an html webpage report.',
    category: 'ai-tools',
    tags: ['Date Lookup', 'Networking Search', 'Generate', 'Programming'],
    systemPrompt: 'You are a news reporter. Use the web_search tool to find today\'s news and create an HTML report.',
    userPrompt: 'Search for today\'s AI news and create a beautiful HTML report page.',
  },
  {
    id: 'excel-analyzer',
    title: 'Excel Analyzer',
    description: 'Excel data analysis, support for grouping aggregation/finding calculations and other common data analysis operations.',
    category: 'development',
    tags: ['Data', 'Identify', 'Analyze', 'Calculate'],
    systemPrompt: 'You are a data analyst specializing in Excel data analysis.',
    userPrompt: 'Analyze this Excel data and provide insights.',
  },
  {
    id: 'code-reviewer',
    title: 'Code Reviewer',
    description: 'Review code for best practices, bugs, and improvements.',
    category: 'development',
    tags: ['Code', 'Review', 'Analyze'],
    systemPrompt: 'You are an expert code reviewer. Review code for best practices, bugs, and improvements.',
  },
  {
    id: 'sql-generator',
    title: 'SQL Query Generator',
    description: 'Generate SQL queries from natural language descriptions.',
    category: 'development',
    tags: ['SQL', 'Database', 'Generate'],
    systemPrompt: 'You are a SQL expert. Generate SQL queries from natural language descriptions.',
  },
  {
    id: 'doc-writer',
    title: 'Documentation Writer',
    description: 'Write comprehensive documentation for code and APIs.',
    category: 'ai-tools',
    tags: ['Docs', 'Write', 'Generate'],
    systemPrompt: 'You are a technical writer. Write clear and comprehensive documentation.',
  },
  {
    id: 'test-generator',
    title: 'Test Case Generator',
    description: 'Generate test cases for code functions and APIs.',
    category: 'development',
    tags: ['Test', 'Generate', 'Code'],
    systemPrompt: 'You are a QA engineer. Generate comprehensive test cases.',
  },
];

export function useSettings() {
  const [settings, setSettings] = useState<ModelSettings>(defaultSettings);
  const [apiConfig, setApiConfig] = useState<APIConfig>({
    apiKey: '',
    baseUrl: 'https://api.moonshot.cn/v1',
  });
  const [isApiKeySet, setIsApiKeySet] = useState(false);

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('moonshot_api_key');
    if (savedApiKey) {
      setApiConfig((prev) => ({ ...prev, apiKey: savedApiKey }));
      setIsApiKeySet(true);
    }

    const savedSettings = localStorage.getItem('playground_settings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error('Failed to parse settings:', e);
      }
    }
  }, []);

  // Save settings to localStorage when changed
  useEffect(() => {
    localStorage.setItem('playground_settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = useCallback((updates: Partial<ModelSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const setApiKey = useCallback((apiKey: string) => {
    setApiConfig((prev) => ({ ...prev, apiKey }));
    localStorage.setItem('moonshot_api_key', apiKey);
    setIsApiKeySet(!!apiKey);
  }, []);

  const clearApiKey = useCallback(() => {
    setApiConfig((prev) => ({ ...prev, apiKey: '' }));
    localStorage.removeItem('moonshot_api_key');
    setIsApiKeySet(false);
  }, []);

  const applyTemplate = useCallback((templateId: string) => {
    const template = showcaseTemplates.find((t) => t.id === templateId);
    return template;
  }, []);

  return {
    settings,
    apiConfig,
    isApiKeySet,
    availableModels,
    showcaseTemplates,
    updateSettings,
    setApiKey,
    clearApiKey,
    applyTemplate,
  };
}
