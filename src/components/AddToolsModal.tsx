import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Check,
  Code,
  FunctionSquare,
  Plug,
  Settings,
  Trash2,
  Eye,
  Copy,
  Play,
  Plus,
} from 'lucide-react';
import type { Tool, CustomFunction } from '@/types';

interface AddToolsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tools: Tool[];
  customFunctions: CustomFunction[];
  onToggleTool: (toolId: string) => void;
  onAddCustomFunction: (func: Omit<CustomFunction, 'id'>) => void;
  onRemoveCustomFunction: (funcId: string) => void;
  onTestCustomFunction: (funcId: string, input: Record<string, any>) => void;
}

export function AddToolsModal({
  open,
  onOpenChange,
  tools,
  customFunctions,
  onToggleTool,
  onAddCustomFunction,
  onRemoveCustomFunction,
  onTestCustomFunction,
}: AddToolsModalProps) {
  const [activeTab, setActiveTab] = useState('selected');
  const [newFunction, setNewFunction] = useState<Partial<CustomFunction>>({
    name: '',
    description: '',
    parametersSchema: {
      type: 'object',
      properties: {},
      required: [],
    },
    code: '',
    language: 'javascript',
  });
  const [testInput, setTestInput] = useState('{}');

  const selectedTools = tools.filter((t) => t.enabled);
  const formulaTools = tools.filter((t) => t.type === 'built-in');

  const handleAddFunction = () => {
    if (newFunction.name && newFunction.description && newFunction.code) {
      onAddCustomFunction({
        name: newFunction.name,
        description: newFunction.description,
        parametersSchema: newFunction.parametersSchema || {
          type: 'object',
          properties: {},
          required: [],
        },
        code: newFunction.code,
        language: 'javascript',
      });
      setNewFunction({
        name: '',
        description: '',
        parametersSchema: {
          type: 'object',
          properties: {},
          required: [],
        },
        code: '',
        language: 'javascript',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Add Tools</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid grid-cols-4">
            <TabsTrigger value="selected" className="gap-2">
              <Check className="h-4 w-4" />
              Selected Tools ({selectedTools.length})
            </TabsTrigger>
            <TabsTrigger value="custom" className="gap-2">
              <Code className="h-4 w-4" />
              Custom Functions
            </TabsTrigger>
            <TabsTrigger value="formula" className="gap-2">
              <FunctionSquare className="h-4 w-4" />
              Formula Tools
            </TabsTrigger>
            <TabsTrigger value="mcp" className="gap-2">
              <Plug className="h-4 w-4" />
              MCP Tools
            </TabsTrigger>
          </TabsList>

          {/* Selected Tools Tab */}
          <TabsContent value="selected" className="flex-1 overflow-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Selected Tools ({selectedTools.length})</h3>
                <Button variant="ghost" size="sm">
                  Clear All
                </Button>
              </div>

              <div className="space-y-2">
                {tools.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-start justify-between p-3 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-start gap-3">
                      <Switch
                        checked={tool.enabled}
                        onCheckedChange={() => onToggleTool(tool.id)}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{tool.name}</span>
                          {tool.type === 'built-in' && (
                            <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                              Formula
                            </span>
                          )}
                          {tool.type === 'custom' && (
                            <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                              Custom
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                      {tool.type !== 'built-in' && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Custom Functions Tab */}
          <TabsContent value="custom" className="flex-1 overflow-auto">
            <div className="space-y-4">
              <h3 className="font-medium">Add Custom Function</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Function Name *</label>
                    <Input
                      placeholder="calculate_length"
                      value={newFunction.name}
                      onChange={(e) =>
                        setNewFunction({ ...newFunction, name: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">
                      Function Description (34/500)
                    </label>
                    <Textarea
                      placeholder="Calculate the length of input text"
                      value={newFunction.description}
                      onChange={(e) =>
                        setNewFunction({
                          ...newFunction,
                          description: e.target.value,
                        })
                      }
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">
                      Parameters Schema * (175/2000)
                    </label>
                    <div className="relative">
                      <div className="absolute top-2 right-2 flex items-center gap-2">
                        <span className="text-xs text-gray-500">JSON</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                      <Textarea
                        value={JSON.stringify(
                          newFunction.parametersSchema,
                          null,
                          2
                        )}
                        onChange={(e) => {
                          try {
                            setNewFunction({
                              ...newFunction,
                              parametersSchema: JSON.parse(e.target.value),
                            });
                          } catch (e) {}
                        }}
                        className="min-h-[200px] font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">
                      Code Implementation * (161/3000)
                    </label>
                    <Select
                      value={newFunction.language}
                      onValueChange={(value: 'javascript' | 'python') =>
                        setNewFunction({ ...newFunction, language: value })
                      }
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="relative">
                    <div className="absolute top-2 right-2">
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <Textarea
                      placeholder={`function main(args) {\n  const { text } = args;\n  \n  if (typeof text !== 'string') {\n    throw new Error('Input must be a string');\n  }\n  \n  return text.length;\n}`}
                      value={newFunction.code}
                      onChange={(e) =>
                        setNewFunction({ ...newFunction, code: e.target.value })
                      }
                      className="min-h-[200px] font-mono text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Test & Validate</label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <label className="text-xs text-gray-500">
                          Example Input * (29/1000)
                        </label>
                        <Textarea
                          placeholder='{ "text": "Hello World" }'
                          value={testInput}
                          onChange={(e) => setTestInput(e.target.value)}
                          className="min-h-[100px] font-mono text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Test Result</label>
                        <div className="min-h-[100px] p-3 border rounded-lg bg-gray-50">
                          <p className="text-sm text-gray-500">
                            Run test to see results
                          </p>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() => {
                        try {
                          const input = JSON.parse(testInput);
                          const func = customFunctions.find(
                            (f) => f.name === newFunction.name
                          );
                          if (func) {
                            onTestCustomFunction(func.id, input);
                          }
                        } catch (e) {}
                      }}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Validate Tool
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleAddFunction}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Function
                </Button>
              </div>

              {/* Existing Custom Functions */}
              {customFunctions.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium">Custom Functions</h4>
                  {customFunctions.map((func) => (
                    <div
                      key={func.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-200"
                    >
                      <div>
                        <span className="font-medium">{func.name}</span>
                        <p className="text-sm text-gray-500">
                          {func.description}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500"
                        onClick={() => onRemoveCustomFunction(func.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Formula Tools Tab */}
          <TabsContent value="formula" className="flex-1 overflow-auto">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Select Formula</label>
                <Select>
                  <SelectTrigger className="w-full mt-2">
                    <SelectValue placeholder="Choose a formula..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web_search">Web Search</SelectItem>
                    <SelectItem value="date">Date & Time</SelectItem>
                    <SelectItem value="rethink">ReThink</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <p className="text-sm text-gray-500">
                Formula tools are pre-built functions. Select a formula and tag to
                view and add its tools to your playground. Formula tools can be
                executed online. Currently, it supports calling official tools
                through Kimi API, see the document.
              </p>

              <div className="space-y-2">
                {formulaTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox checked={tool.enabled} />
                      <div>
                        <span className="font-medium">{tool.name}</span>
                        <p className="text-sm text-gray-500">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* MCP Tools Tab */}
          <TabsContent value="mcp" className="flex-1 overflow-auto">
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <Plug className="h-12 w-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium mb-2">No Connected Servers</h3>
              <p className="text-sm text-gray-500 mb-4">
                Connect MCP servers to use MCP tools
              </p>
              <Button>
                <Settings className="h-4 w-4 mr-2" />
                Manage Servers
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
