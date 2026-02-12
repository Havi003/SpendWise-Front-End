import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { Download, TrendingUp, Calendar } from 'lucide-react';

export function ReportsPage() {
  const [timeRange, setTimeRange] = useState('6months');

  // Mock spending data over time - KSh amounts
  const spendingOverTime = [
    { month: 'May', spending: 240500, income: 455000, predicted: null },
    { month: 'Jun', spending: 273000, income: 455000, predicted: null },
    { month: 'Jul', spending: 249600, income: 455000, predicted: null },
    { month: 'Aug', spending: 292500, income: 455000, predicted: null },
    { month: 'Sep', spending: 283400, income: 455000, predicted: null },
    { month: 'Oct', spending: 243750, income: 455000, predicted: null },
    { month: 'Nov', spending: null, income: null, predicted: 279500 },
    { month: 'Dec', spending: null, income: null, predicted: 299000 },
  ];

  // Mock category breakdown - KSh amounts
  const categoryBreakdown = [
    { category: 'Food & Dining', amount: 50310, percentage: 20.6 },
    { category: 'Transport', amount: 23660, percentage: 9.7 },
    { category: 'Utilities', amount: 16250, percentage: 6.7 },
    { category: 'Entertainment', amount: 12870, percentage: 5.3 },
    { category: 'Shopping', amount: 31850, percentage: 13.1 },
    { category: 'Healthcare', amount: 20280, percentage: 8.3 },
    { category: 'Other', amount: 88530, percentage: 36.3 },
  ];

  // Mock forecast data - KSh amounts
  const forecastData = [
    { month: 'Oct', actual: 359450, predicted: 357500, balance: 359450 },
    { month: 'Nov', actual: null, predicted: 338000, balance: 377000 },
    { month: 'Dec', actual: null, predicted: 331500, balance: 409500 },
    { month: 'Jan', actual: null, predicted: 312000, balance: 442000 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6b7280'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:pt-20">
      <div className="flex justify-between items-center mb-6">
        <h1>Reports & Forecast</h1>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
            <SelectItem value="1year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
          <TabsTrigger value="forecast">Forecast</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Spending Trends Chart */}
          <Card className="p-6">
            <h3 className="mb-4">Spending & Income Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spendingOverTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="spending"
                  stroke="#ef4444"
                  strokeWidth={2}
                  name="Spending"
                />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Income"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-1">Average Monthly Spending</p>
              <p className="text-blue-600 mb-2">KSh263,770</p>
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>8% less than last period</span>
              </div>
            </Card>
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-1">Largest Expense Category</p>
              <p className="text-blue-600 mb-2">Food & Dining</p>
              <p className="text-gray-600 text-sm">20.6% of total spending</p>
            </Card>
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-1">Savings Rate</p>
              <p className="text-blue-600 mb-2">42%</p>
              <p className="text-gray-600 text-sm">Of monthly income</p>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-6">
          {/* Category Pie Chart */}
          <Card className="p-6">
            <h3 className="mb-4">Spending by Category</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    dataKey="amount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {categoryBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="flex flex-col justify-center">
                {categoryBreakdown.map((item, index) => (
                  <div key={item.category} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">KSh{item.amount.toLocaleString()}</p>
                      <p className="text-xs text-gray-600">{item.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Category Bar Chart */}
          <Card className="p-6">
            <h3 className="mb-4">Category Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryBreakdown}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="forecast" className="space-y-6">
          {/* Predictive Forecast Chart */}
          <Card className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="mb-1">Balance Forecast</h3>
                <p className="text-gray-600 text-sm">ML-powered predictions based on your spending patterns</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-purple-100 rounded-lg">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-purple-600">AI Forecast</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                  name="Projected Balance"
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.2}
                  strokeDasharray="5 5"
                  name="Predicted Spending"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Forecast Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h4 className="mb-3">Predicted Next Month</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Spending</span>
                  <span>KSh279,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Balance</span>
                  <span className="text-green-600">KSh377,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Confidence</span>
                  <span>87%</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-purple-50 border-purple-200">
              <h4 className="mb-3">AI Recommendations</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Reduce dining expenses by KSh6,500 to stay on track</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Your transport costs are trending upward</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>On track to meet your savings goals</span>
                </li>
              </ul>
            </Card>
          </div>

          {/* Export Options */}
          <Card className="p-6">
            <h3 className="mb-4">Custom Report Generator</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Start Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  defaultValue="2025-01-01"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-2 block">End Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  defaultValue="2025-10-15"
                />
              </div>
              <div className="flex items-end">
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}