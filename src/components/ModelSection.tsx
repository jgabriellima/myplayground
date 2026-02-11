import { Settings2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ModelSettings } from '@/types';

interface ModelSectionProps {
  settings: ModelSettings;
  availableModels: string[];
  onUpdateSettings: (updates: Partial<ModelSettings>) => void;
}

export function ModelSection({
  settings,
  availableModels,
  onUpdateSettings,
}: ModelSectionProps) {
  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-gray-500" />
          <h3 className="font-medium text-sm">Model</h3>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <Settings2 className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Quick Settings Label */}
        <p className="text-xs text-gray-500">Quick Settings</p>

        {/* Model Select */}
        <Select
          value={settings.model}
          onValueChange={(value) => onUpdateSettings({ model: value })}
        >
          <SelectTrigger className="w-full text-sm">
            <SelectValue placeholder="Select model" />
          </SelectTrigger>
          <SelectContent>
            {availableModels.map((model) => (
              <SelectItem key={model} value={model} className="text-sm">
                {model}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Temperature Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Temperature</label>
            <span className="text-sm text-gray-900 font-medium">
              {settings.temperature}
            </span>
          </div>
          <Slider
            value={[settings.temperature]}
            onValueChange={([value]) => onUpdateSettings({ temperature: value })}
            min={0}
            max={2}
            step={0.1}
            className="w-full"
          />
        </div>

        {/* Top P Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600">Top P</label>
            <span className="text-sm text-gray-900 font-medium">
              {settings.topP}
            </span>
          </div>
          <Slider
            value={[settings.topP]}
            onValueChange={([value]) => onUpdateSettings({ topP: value })}
            min={0}
            max={1}
            step={0.1}
            className="w-full"
          />
        </div>

        {/* Streaming Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-sm text-gray-600">Streaming</label>
          <Switch
            checked={settings.streaming}
            onCheckedChange={(checked) =>
              onUpdateSettings({ streaming: checked })
            }
          />
        </div>
      </div>
    </div>
  );
}
