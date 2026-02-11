import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LayoutGrid, Code, Wand2, Newspaper, FileSpreadsheet } from 'lucide-react';
import type { ShowcaseTemplate } from '@/types';

interface ShowcaseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  templates: ShowcaseTemplate[];
  onSelectTemplate: (template: ShowcaseTemplate) => void;
}

type Category = 'all' | 'development' | 'ai-tools';

export function ShowcaseModal({
  open,
  onOpenChange,
  templates,
  onSelectTemplate,
}: ShowcaseModalProps) {
  const [category, setCategory] = useState<Category>('all');

  const filteredTemplates =
    category === 'all'
      ? templates
      : templates.filter((t) => t.category === category);

  const categories: { value: Category; label: string; icon: React.ReactNode }[] =
    [
      { value: 'all', label: 'All', icon: <LayoutGrid className="h-4 w-4" /> },
      {
        value: 'development',
        label: 'Development',
        icon: <Code className="h-4 w-4" />,
      },
      {
        value: 'ai-tools',
        label: 'AI tools',
        icon: <Wand2 className="h-4 w-4" />,
      },
    ];

  const getTemplateIcon = (id: string) => {
    switch (id) {
      case 'today-news':
        return <Newspaper className="h-8 w-8 text-blue-500" />;
      case 'excel-analyzer':
        return <FileSpreadsheet className="h-8 w-8 text-green-500" />;
      default:
        return <Wand2 className="h-8 w-8 text-purple-500" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Showcase</DialogTitle>
          <p className="text-sm text-gray-500">
            Select preset conversation templates to quickly start your AI
            conversation experience
          </p>
        </DialogHeader>

        <div className="flex items-center gap-2 mt-4">
          <span className="text-sm text-gray-600">Category:</span>
          <div className="flex gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                variant={category === cat.value ? 'default' : 'outline'}
                size="sm"
                className="gap-2"
                onClick={() => setCategory(cat.value)}
              >
                {cat.icon}
                {cat.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4 overflow-auto">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer"
              onClick={() => onSelectTemplate(template)}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-50 rounded-lg">
                  {getTemplateIcon(template.id)}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{template.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {template.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {template.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="text-xs font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
