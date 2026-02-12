import { Card } from './ui/card';
import { Button } from './ui/button';
import { Lightbulb, X } from 'lucide-react';
import { useState } from 'react';

interface DemoHelperProps {
  onSimulate: () => void;
}

export function DemoHelper({ onSimulate }: DemoHelperProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="fixed bottom-24 right-4 z-40 max-w-xs">
      {isExpanded ? (
        <Card className="p-4 shadow-xl border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 p-2 bg-purple-100 rounded-lg">
              <Lightbulb className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-purple-900">Demo Mode</h4>
                <button
                  onClick={() => setIsDismissed(true)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-purple-800 mb-3">
                Click the button to simulate receiving M-Pesa transaction notifications and watch
                the app respond in real-time!
              </p>
              <Button
                onClick={onSimulate}
                size="sm"
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                Simulate Transaction
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <button
          onClick={() => setIsExpanded(true)}
          className="p-3 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 transition-colors"
        >
          <Lightbulb className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
