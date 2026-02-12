import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, Calendar, MapPin, TrendingUp, Lightbulb, AlertCircle } from 'lucide-react';

interface TransactionDetailProps {
  transaction: {
    id: string;
    type: 'sent' | 'received' | 'withdrawal' | 'deposit';
    amount: number;
    recipient?: string;
    sender?: string;
    timestamp: Date;
    code: string;
    category?: string;
    location?: string;
  };
  onBack: () => void;
}

export function TransactionDetailView({ transaction, onBack }: TransactionDetailProps) {
  // Generate AI insights based on transaction type
  const getAIInsight = () => {
    if (transaction.type === 'withdrawal') {
      return {
        title: 'Cash Spending Pattern Detected',
        message:
          'You have withdrawn cash 3 times this week. Cash spending is harder to track. Would you like to set a cash limit for January?',
        type: 'warning' as const,
        action: 'Set Cash Limit',
      };
    } else if (transaction.type === 'sent' && transaction.amount > 500) {
      return {
        title: 'Large Transaction Alert',
        message:
          'This is your second payment over Ksh500 this week. Consider reviewing your budget to ensure you stay on track with your savings goals.',
        type: 'info' as const,
        action: 'Review Budget',
      };
    } else if (transaction.category === 'Food & Dining') {
      return {
        title: 'Dining Expense Insight',
        message:
          'Your dining expenses are 40% higher than usual this week. You might want to consider meal prepping to reduce costs.',
        type: 'tip' as const,
        action: 'See Suggestions',
      };
    }
    return null;
  };

  const insight = getAIInsight();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="mb-6">Transaction Details</h1>

        {/* Transaction Summary Card */}
        <Card className="p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Amount</p>
              <h2
                className={
                  transaction.type === 'sent' || transaction.type === 'withdrawal'
                    ? 'text-red-600'
                    : 'text-green-600'
                }
              >
                {transaction.type === 'sent' || transaction.type === 'withdrawal' ? '-' : '+'}
                Ksh{transaction.amount.toFixed(2)}
              </h2>
            </div>
            <Badge
              className={
                transaction.type === 'received' || transaction.type === 'deposit'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }
            >
              {transaction.type === 'sent' && 'Payment'}
              {transaction.type === 'received' && 'Received'}
              {transaction.type === 'withdrawal' && 'Withdrawal'}
              {transaction.type === 'deposit' && 'Deposit'}
            </Badge>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Date & Time</p>
                <p className="text-gray-900">
                  {transaction.timestamp.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-gray-600 text-sm">
                  {transaction.timestamp.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })}
                </p>
              </div>
            </div>

            {(transaction.recipient || transaction.sender) && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">
                    {transaction.type === 'sent' ? 'Recipient' : 'Sender'}
                  </p>
                  <p className="text-gray-900">{transaction.recipient || transaction.sender}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Transaction Code</p>
                <p className="text-gray-900 font-mono">{transaction.code}</p>
              </div>
            </div>

            {transaction.category && (
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <Badge variant="outline">{transaction.category}</Badge>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* AI Insight Card */}
        {insight && (
          <Card
            className={`p-6 border-2 ${
              insight.type === 'warning'
                ? 'border-orange-300 bg-orange-50'
                : insight.type === 'info'
                ? 'border-blue-300 bg-blue-50'
                : 'border-purple-300 bg-purple-50'
            }`}
          >
            <div className="flex gap-4">
              <div
                className={`p-3 rounded-lg h-fit flex-shrink-0 ${
                  insight.type === 'warning'
                    ? 'bg-orange-100'
                    : insight.type === 'info'
                    ? 'bg-blue-100'
                    : 'bg-purple-100'
                }`}
              >
                {insight.type === 'warning' ? (
                  <AlertCircle
                    className={`w-6 h-6 ${
                      insight.type === 'warning'
                        ? 'text-orange-600'
                        : insight.type === 'info'
                        ? 'text-blue-600'
                        : 'text-purple-600'
                    }`}
                  />
                ) : (
                  <Lightbulb
                    className={`w-6 h-6 ${
                      insight.type === 'warning'
                        ? 'text-orange-600'
                        : insight.type === 'info'
                        ? 'text-blue-600'
                        : 'text-purple-600'
                    }`}
                  />
                )}
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-gray-900">{insight.title}</h3>
                <p className="text-gray-700 text-sm mb-4">{insight.message}</p>
                <Button
                  variant="default"
                  size="sm"
                  className={
                    insight.type === 'warning'
                      ? 'bg-orange-600 hover:bg-orange-700'
                      : insight.type === 'info'
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'bg-purple-600 hover:bg-purple-700'
                  }
                >
                  {insight.action}
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Additional Context */}
        <Card className="p-6 mt-6">
          <h3 className="mb-4">Transaction History</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-gray-600">Similar transactions this month</span>
              <span className="font-medium">3</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-gray-600">Average transaction amount</span>
              <span className="font-medium">Ksh{(transaction.amount * 0.85).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Impact on monthly budget</span>
              <span className="font-medium text-orange-600">+2.3%</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}