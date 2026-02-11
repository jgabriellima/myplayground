import { Sparkles } from 'lucide-react';

export function NotificationBanner() {
  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100 px-4 py-2">
      <div className="flex items-center justify-center gap-2 text-sm text-amber-800">
        <Sparkles className="h-4 w-4 text-amber-500" />
        <span>
          <strong>New kimi k2.5 Multi-modal Model released!</strong> Now supports multimodal understanding and processing.{' '}
          <a href="#" className="underline hover:text-amber-900">
            Limited-time top-up bonus is live!
          </a>
        </span>
      </div>
    </div>
  );
}
