import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Plus, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Budget {
  id: number;
  category: string;
  budgeted: number;
  spent: number;
  percentage: number;
}

interface Goal {
  id: number;
  title: string;
  target: number;
  current: number;
  deadline: string;
  percentage: number;
}

export function BudgetingGoalsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([
    { id: 1, category: 'Food & Dining', budgeted: 65000, spent: 50342, percentage: 77.5 },
    { id: 2, category: 'Transport', budgeted: 26000, spent: 23725, percentage: 91.3 },
    { id: 3, category: 'Utilities', budgeted: 39000, spent: 16250, percentage: 41.7 },
    { id: 4, category: 'Entertainment', budgeted: 19500, spent: 12843, percentage: 65.9 },
    { id: 5, category: 'Shopping', budgeted: 52000, spent: 31850, percentage: 61.3 },
  ]);

  const [goals, setGoals] = useState<Goal[]>([
    {
      id: 1,
      title: 'Emergency Fund',
      target: 650000, // ~5000 USD converted
      current: 370500, // ~2850 USD converted
      deadline: '2025-12-31',
      percentage: 57,
    },
    {
      id: 2,
      title: 'Vacation Savings',
      target: 260000, // ~2000 USD converted
      current: 184600, // ~1420 USD converted
      deadline: '2025-11-30',
      percentage: 71,
    },
    {
      id: 3,
      title: 'New Laptop',
      target: 195000, // ~1500 USD converted
      current: 58500, // ~450 USD converted
      deadline: '2025-10-31',
      percentage: 30,
    },
  ]);

  const getBudgetStatus = (percentage: number) => {
    if (percentage >= 90) return { color: 'red', label: 'Critical' };
    if (percentage >= 75) return { color: 'orange', label: 'Warning' };
    return { color: 'green', label: 'Good' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:pt-20">
      <h1 className="mb-6">Budgets & Goals</h1>

      <Tabs defaultValue="budgets" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="budgets">Budgets</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="budgets" className="space-y-6">
          {/* Budget Creator */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="p-6 border-2 border-dashed border-gray-200 hover:border-blue-400 cursor-pointer transition-colors">
                <div className="flex items-center justify-center gap-3 text-gray-600">
                  <Plus className="w-5 h-5" />
                  <span>Create New Budget</span>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Budget</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="budget-category">Category</Label>
                  <Input id="budget-category" placeholder="e.g., Groceries" />
                </div>
                <div>
                  <Label htmlFor="budget-amount">Monthly Budget (KSh)</Label>
                  <Input id="budget-amount" type="number" placeholder="65000" />
                </div>
                <Button className="w-full">Create Budget</Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Budget Progress Cards */}
          <div className="space-y-4">
            {budgets.map((budget) => {
              const status = getBudgetStatus(budget.percentage);
              return (
                <Card key={budget.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="mb-1">{budget.category}</h3>
                      <p className="text-gray-600 text-sm">
                        KSh{budget.spent.toLocaleString()} of KSh{budget.budgeted.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {status.color === 'red' && (
                        <AlertCircle className="w-5 h-5 text-red-600" />
                      )}
                      {status.color === 'orange' && (
                        <AlertCircle className="w-5 h-5 text-orange-600" />
                      )}
                      {status.color === 'green' && (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      )}
                      <span
                        className={`text-sm ${
                          status.color === 'red'
                            ? 'text-red-600'
                            : status.color === 'orange'
                            ? 'text-orange-600'
                            : 'text-green-600'
                        }`}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>
                  <Progress
                    value={budget.percentage}
                    className={`h-3 ${
                      status.color === 'red'
                        ? '[&>div]:bg-red-600'
                        : status.color === 'orange'
                        ? '[&>div]:bg-orange-600'
                        : '[&>div]:bg-green-600'
                    }`}
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-gray-600">{budget.percentage.toFixed(1)}% used</span>
                    <span className="text-sm text-gray-600">
                      KSh{(budget.budgeted - budget.spent).toLocaleString()} remaining
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Overall Summary */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="mb-3">Monthly Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Total Budgeted</p>
                <p className="text-blue-600">
                  KSh{budgets.reduce((sum, b) => sum + b.budgeted, 0).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Spent</p>
                <p className="text-blue-600">
                  KSh{budgets.reduce((sum, b) => sum + b.spent, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          {/* Goal Creator */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="p-6 border-2 border-dashed border-gray-200 hover:border-green-400 cursor-pointer transition-colors">
                <div className="flex items-center justify-center gap-3 text-gray-600">
                  <Plus className="w-5 h-5" />
                  <span>Create New Goal</span>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Savings Goal</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="goal-title">Goal Title</Label>
                  <Input id="goal-title" placeholder="e.g., Emergency Fund" />
                </div>
                <div>
                  <Label htmlFor="goal-target">Target Amount (KSh)</Label>
                  <Input id="goal-target" type="number" placeholder="650000" />
                </div>
                <div>
                  <Label htmlFor="goal-current">Current Amount (KSh)</Label>
                  <Input id="goal-current" type="number" placeholder="0" />
                </div>
                <div>
                  <Label htmlFor="goal-deadline">Target Date</Label>
                  <Input id="goal-deadline" type="date" />
                </div>
                <Button className="w-full">Create Goal</Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Goal Tracker Cards */}
          <div className="space-y-4">
            {goals.map((goal) => (
              <Card key={goal.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="mb-1">{goal.title}</h3>
                    <p className="text-gray-600 text-sm">
                      KSh{goal.current.toLocaleString()} of KSh{goal.target.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-green-600 mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{goal.percentage}%</span>
                    </div>
                    <p className="text-gray-600 text-sm">Due: {goal.deadline}</p>
                  </div>
                </div>

                <Progress value={goal.percentage} className="h-3 mb-3" />

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    KSh{(goal.target - goal.current).toLocaleString()} to go
                  </span>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        Add Funds
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add to {goal.title}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div>
                          <Label htmlFor={`add-amount-${goal.id}`}>Amount (KSh)</Label>
                          <Input
                            id={`add-amount-${goal.id}`}
                            type="number"
                            placeholder="100"
                          />
                        </div>
                        <Button className="w-full">Add Funds</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </Card>
            ))}
          </div>

          {/* Goals Summary */}
          <Card className="p-6 bg-green-50 border-green-200">
            <h3 className="mb-3">Goals Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Total Target</p>
                <p className="text-green-600">
                  KSh{goals.reduce((sum, g) => sum + g.target, 0).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Saved</p>
                <p className="text-green-600">
                  KSh{goals.reduce((sum, g) => sum + g.current, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}