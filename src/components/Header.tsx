import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Home, ChevronDown, User, Key, LogOut, Settings } from 'lucide-react';

interface HeaderProps {
  isApiKeySet: boolean;
  onSetApiKey: (key: string) => void;
  onClearApiKey: () => void;
}

export function Header({ isApiKeySet, onSetApiKey, onClearApiKey }: HeaderProps) {
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSaveApiKey = () => {
    if (apiKeyInput.trim()) {
      onSetApiKey(apiKeyInput.trim());
      setApiKeyInput('');
      setIsDialogOpen(false);
    }
  };

  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-4 sticky top-0 z-50">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Home className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <span>Personal</span>
          <ChevronDown className="h-3 w-3" />
          <span className="text-gray-400">/</span>
          <span>default</span>
          <ChevronDown className="h-3 w-3" />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <nav className="hidden md:flex items-center gap-1 mr-4">
          <Button variant="ghost" size="sm" className="text-sm text-gray-600">
            Contact Sales
          </Button>
          <Button variant="ghost" size="sm" className="text-sm text-gray-600">
            Blog
          </Button>
          <Button variant="ghost" size="sm" className="text-sm text-gray-600">
            Docs
          </Button>
          <Button variant="ghost" size="sm" className="text-sm text-gray-600 font-medium">
            Playground
          </Button>
        </nav>

        {/* API Key Status */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              variant={isApiKeySet ? 'default' : 'outline'}
              size="sm"
              className={`gap-2 ${isApiKeySet ? 'bg-green-600 hover:bg-green-700' : 'border-amber-500 text-amber-600'}`}
            >
              <Key className="h-4 w-4" />
              {isApiKeySet ? 'API Key Set' : 'Set API Key'}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Configure API Key</DialogTitle>
              <DialogDescription>
                Enter your Moonshot AI API key to start using the playground.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">API Key</label>
                <Input
                  type="password"
                  placeholder="sk-..."
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                />
              </div>
              {isApiKeySet && (
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  API key is configured
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2">
              {isApiKeySet && (
                <Button variant="outline" onClick={onClearApiKey}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              )}
              <Button onClick={handleSaveApiKey}>Save</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-blue-600 text-white hover:bg-blue-700">
              <User className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <User className="h-4 w-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
