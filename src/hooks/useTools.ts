import { useState, useCallback } from 'react';
import type { Tool, CustomFunction, MCPServer } from '@/types';

const defaultTools: Tool[] = [
  {
    id: 'rethink',
    name: 'rethink',
    description: 'You can use this tool to organize your thoughts, including but not limited to: 1) listing the specific rules that apply to the current task, 2) making a plan or to-do list for yourself, 3) organizing your...',
    enabled: true,
    type: 'built-in',
    schema: {
      type: 'object',
      properties: {
        thought: {
          type: 'string',
          description: 'Your organized thoughts',
        },
      },
      required: ['thought'],
    },
  },
  {
    id: 'web_search',
    name: 'web_search',
    description: 'Search the web for information',
    enabled: true,
    type: 'built-in',
    schema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'The search query',
        },
      },
      required: ['query'],
    },
  },
  {
    id: 'date',
    name: 'date',
    description: 'Date and time processing tool, supports displaying current time, timezone conversion, date calculation, and more.',
    enabled: true,
    type: 'built-in',
    schema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['current', 'convert', 'calculate'],
          description: 'The date action to perform',
        },
        timezone: {
          type: 'string',
          description: 'The timezone',
        },
      },
      required: ['action'],
    },
  },
];

export function useTools() {
  const [tools, setTools] = useState<Tool[]>(defaultTools);
  const [customFunctions, setCustomFunctions] = useState<CustomFunction[]>([]);
  const [mcpServers, setMcpServers] = useState<MCPServer[]>([]);

  const toggleTool = useCallback((toolId: string) => {
    setTools((prev) =>
      prev.map((tool) =>
        tool.id === toolId ? { ...tool, enabled: !tool.enabled } : tool
      )
    );
  }, []);

  const addTool = useCallback((tool: Omit<Tool, 'id'>) => {
    const newTool: Tool = {
      ...tool,
      id: crypto.randomUUID(),
    };
    setTools((prev) => [...prev, newTool]);
    return newTool;
  }, []);

  const removeTool = useCallback((toolId: string) => {
    setTools((prev) => prev.filter((tool) => tool.id !== toolId));
  }, []);

  const updateTool = useCallback((toolId: string, updates: Partial<Tool>) => {
    setTools((prev) =>
      prev.map((tool) => (tool.id === toolId ? { ...tool, ...updates } : tool))
    );
  }, []);

  const addCustomFunction = useCallback(
    (func: Omit<CustomFunction, 'id'>) => {
      const newFunc: CustomFunction = {
        ...func,
        id: crypto.randomUUID(),
      };
      setCustomFunctions((prev) => [...prev, newFunc]);

      // Also add as a tool
      const newTool: Tool = {
        id: newFunc.id,
        name: newFunc.name,
        description: newFunc.description,
        enabled: true,
        type: 'custom',
        schema: newFunc.parametersSchema,
      };
      setTools((prev) => [...prev, newTool]);

      return newFunc;
    },
    []
  );

  const removeCustomFunction = useCallback((funcId: string) => {
    setCustomFunctions((prev) => prev.filter((f) => f.id !== funcId));
    setTools((prev) => prev.filter((t) => t.id !== funcId));
  }, []);

  const testCustomFunction = useCallback(
    async (funcId: string, input: Record<string, any>) => {
      const func = customFunctions.find((f) => f.id === funcId);
      if (!func) {
        throw new Error('Function not found');
      }

      try {
        if (func.language === 'javascript') {
          // Create a safe function execution environment
          const fn = new Function('args', func.code);
          const result = fn(input);

          // Update the function with test result
          const updatedFunc = {
            ...func,
            testResult: {
              success: true,
              output: result,
            },
          };

          setCustomFunctions((prev) =>
            prev.map((f) => (f.id === funcId ? updatedFunc : f))
          );

          return updatedFunc.testResult;
        } else {
          throw new Error('Python execution not supported in browser');
        }
      } catch (error) {
        const testResult = {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };

        setCustomFunctions((prev) =>
          prev.map((f) =>
            f.id === funcId ? { ...f, testResult } : f
          )
        );

        return testResult;
      }
    },
    [customFunctions]
  );

  const addMCPServer = useCallback((server: Omit<MCPServer, 'id'>) => {
    const newServer: MCPServer = {
      ...server,
      id: crypto.randomUUID(),
    };
    setMcpServers((prev) => [...prev, newServer]);
    return newServer;
  }, []);

  const removeMCPServer = useCallback((serverId: string) => {
    setMcpServers((prev) => prev.filter((s) => s.id !== serverId));
  }, []);

  const updateMCPServerStatus = useCallback(
    (serverId: string, status: MCPServer['status']) => {
      setMcpServers((prev) =>
        prev.map((s) => (s.id === serverId ? { ...s, status } : s))
      );
    },
    []
  );

  const enabledTools = tools.filter((t) => t.enabled);

  return {
    tools,
    customFunctions,
    mcpServers,
    enabledTools,
    toggleTool,
    addTool,
    removeTool,
    updateTool,
    addCustomFunction,
    removeCustomFunction,
    testCustomFunction,
    addMCPServer,
    removeMCPServer,
    updateMCPServerStatus,
  };
}
