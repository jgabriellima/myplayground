import { Plug, Settings, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { MCPServer } from '@/types';

interface MCPSectionProps {
  servers: MCPServer[];
  onManageServers: () => void;
}

export function MCPSection({ servers, onManageServers }: MCPSectionProps) {
  const connectedCount = servers.filter((s) => s.status === 'connected').length;
  const totalTools = servers.reduce((acc, s) => acc + s.tools.length, 0);
  const enabledTools = servers.reduce(
    (acc, s) => acc + s.tools.filter((t) => t.enabled).length,
    0
  );

  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Plug className="h-4 w-4 text-gray-500" />
          <h3 className="font-medium text-sm">MCP Servers</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={onManageServers}
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center">
          <div className="text-lg font-semibold text-green-600">
            {connectedCount}
          </div>
          <div className="text-xs text-gray-500">Connected</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">{totalTools}</div>
          <div className="text-xs text-gray-500">Available Tools</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">
            {enabledTools}
          </div>
          <div className="text-xs text-gray-500">Enabled</div>
        </div>
      </div>

      {/* Empty State */}
      {servers.length === 0 && (
        <div className="text-center py-4">
          <Server className="h-8 w-8 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500">No servers configured</p>
          <Button
            variant="link"
            size="sm"
            className="text-blue-600"
            onClick={onManageServers}
          >
            Add first server
          </Button>
        </div>
      )}

      {/* Server List */}
      <div className="space-y-2">
        {servers.map((server) => (
          <div
            key={server.id}
            className="flex items-center justify-between p-2 rounded-lg border border-gray-200 bg-white"
          >
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  server.status === 'connected'
                    ? 'bg-green-500'
                    : server.status === 'error'
                    ? 'bg-red-500'
                    : 'bg-gray-400'
                }`}
              />
              <span className="text-sm font-medium truncate max-w-[120px]">
                {server.name}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {server.tools.filter((t) => t.enabled).length}/{server.tools.length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
