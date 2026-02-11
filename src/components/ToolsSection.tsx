import { Wrench, Plus, Eye } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import type { Tool } from '@/types';

interface ToolsSectionProps {
  tools: Tool[];
  onToggleTool: (toolId: string) => void;
  onAddTool: () => void;
}

export function ToolsSection({ tools, onToggleTool, onAddTool }: ToolsSectionProps) {
  const enabledCount = tools.filter((t) => t.enabled).length;

  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-gray-500" />
          <h3 className="font-medium text-sm">Tools</h3>
          <span className="text-xs text-gray-500">{enabledCount} selected</span>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onAddTool}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className="flex items-center justify-between p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Switch
                checked={tool.enabled}
                onCheckedChange={() => onToggleTool(tool.id)}
                className="data-[state=checked]:bg-blue-600"
              />
              <span className="text-sm font-medium">{tool.name}</span>
              <button className="text-gray-400 hover:text-gray-600">
                <Eye className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
