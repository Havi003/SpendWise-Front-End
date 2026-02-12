import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Eye, EyeOff, TrendingUp, TrendingDown, AlertTriangle, Plus, FileText, Zap, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Transaction } from './TransactionNotification';
import { DemoHelper } from './DemoHelper';

interface DashboardPageProps {
  budgetHealth: {
    status: 'good' | 'warning' | 'critical';
    spent: number;
    total: number;
    percentage: number;
  };
  transactions: Transaction[];
  onSimulateTransaction: () => void;
  onViewTransaction: (transaction: Transaction) => void;
}

export function DashboardPage({
  budgetHealth,
  transactions,
  onSimulateTransaction,
  onViewTransaction,
}: DashboardPageProps) {
  const [balanceVisible, setBalanceVisible] = useState(true);

  // Mock data - KSh amounts
  const bankBalance = 318598; // ~2450 USD converted
  const mpesaBalance = 40976; // ~315 USD converted
  const totalBalance = bankBalance + mpesaBalance;

  const coachingNudges = [
    {
      id: 1,
      type: 'warning',
      title: 'Transport Budget Alert',
      message: 'You will exceed your transport budget by KSh2,600 this month based on current trends.',
      action: 'Review Budget',
      icon: AlertTriangle,
      color: 'orange',
    },
    {
      id: 2,
      type: 'success',
      title: 'Great Progress!',
      message: 'You\'re on track to save KSh19,500 more than planned this month.',
      action: 'View Goals',
      icon: TrendingUp,
      color: 'green',
    },
    {
      id: 3,
      type: 'info',
      title: 'Unusual Spending Detected',
      message: 'Your dining expenses are 40% higher than usual this week.',
      action: 'See Details',
      icon: TrendingDown,
      color: 'blue',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:pt-20">
      <div className="flex items-center justify-between mb-6">
        <h1>Dashboard</h1>
        <Button onClick={onSimulateTransaction} variant="outline" size="sm">
          <Zap className="w-4 h-4 mr-2" />
          Simulate Transaction
        </Button>
      </div>

      {/* Net Balance Card */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-blue-100 text-sm mb-1">Total Balance</p>
            <div className="flex items-baseline gap-3">
              {balanceVisible ? (
                <h2 className="text-white">KSh{totalBalance.toLocaleString()}</h2>
              ) : (
                <h2 className="text-white">••••••</h2>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setBalanceVisible(!balanceVisible)}
            className="text-white hover:bg-white/20"
          >
            {balanceVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
          <div>
            <p className="text-blue-100 text-sm mb-1">Bank Accounts</p>
            <p className="text-white">{balanceVisible ? `KSh${bankBalance.toLocaleString()}` : '••••••'}</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">M-Pesa</p>
            <p className="text-white">{balanceVisible ? `KSh${mpesaBalance.toLocaleString()}` : '••••••'}</p>
          </div>
        </div>
      </Card>

      {/* Budget Health Widget */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Budget Health</h3>
          <Badge
            className={
              budgetHealth.status === 'good'
                ? 'bg-green-100 text-green-800'
                : budgetHealth.status === 'warning'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }
          >
            {budgetHealth.status === 'good' && '🟢 On Track'}
            {budgetHealth.status === 'warning' && '🟡 Warning'}
            {budgetHealth.status === 'critical' && '🔴 Over Budget'}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Spent this month</span>
            <span>
              Ksh{budgetHealth.spent.toFixed(2)} / Ksh{budgetHealth.total.toFixed(2)}
            </span>
          </div>
          <Progress value={budgetHealth.percentage} className="h-3" />
          <p className="text-sm text-gray-600 text-center">
            {budgetHealth.percentage.toFixed(1)}% of total budget used
          </p>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {transactions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No transactions yet</p>
          ) : (
            transactions.slice(0, 5).map((transaction) => (
              <div
                key={transaction.id}
                onClick={() => onViewTransaction(transaction)}
                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <div
                  className={`p-2 rounded-lg ${
                    transaction.type === 'received' || transaction.type === 'deposit'
                      ? 'bg-green-100'
                      : 'bg-red-100'
                  }`}
                >
                  {transaction.type === 'received' || transaction.type === 'deposit' ? (
                    <ArrowUpRight className="w-5 h-5 text-green-600" />
                  ) : (
                    <ArrowDownRight className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {transaction.recipient || transaction.sender || 'Transaction'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {transaction.timestamp.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-medium ${
                      transaction.type === 'received' || transaction.type === 'deposit'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'received' || transaction.type === 'deposit' ? '+' : '-'}
                    Ksh{transaction.amount.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">{transaction.code}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Coaching Nudge Feed */}
      <div className="mb-6">
        <h3 className="mb-4">Coaching Insights</h3>
        <div className="space-y-3">
          {coachingNudges.map((nudge) => {
            const Icon = nudge.icon;
            return (
              <Card key={nudge.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div
                    className={`p-3 rounded-lg h-fit ${
                      nudge.color === 'orange'
                        ? 'bg-orange-100'
                        : nudge.color === 'green'
                        ? 'bg-green-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        nudge.color === 'orange'
                          ? 'text-orange-600'
                          : nudge.color === 'green'
                          ? 'text-green-600'
                          : 'text-blue-600'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1">{nudge.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{nudge.message}</p>
                    <Button variant="link" className="p-0 h-auto">
                      {nudge.action} →
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}</div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer border-2 border-dashed border-gray-200 hover:border-blue-400">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Plus className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4>Log Manual Expense</h4>
                  <p className="text-gray-600 text-sm">Add a cash transaction</p>
                </div>
              </div>
            </Card>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log Manual Expense</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="amount">Amount (KSh)</Label>
                <Input id="amount" type="number" placeholder="0.00" />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="food">Food & Dining</SelectItem>
                    <SelectItem value="transport">Transport</SelectItem>
                    <SelectItem value="utilities">Utilities</SelectItem>
                    <SelectItem value="entertainment">Entertainment</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="e.g., Lunch at cafe" />
              </div>
              <Button className="w-full">Save Expense</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer border-2 border-dashed border-gray-200 hover:border-green-400">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h4>Review Transactions</h4>
              <p className="text-gray-600 text-sm">Check recent activity</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Demo Helper */}
      <DemoHelper onSimulate={onSimulateTransaction} />
    </div>
  );
}