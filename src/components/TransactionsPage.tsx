import { useEffect, useState } from 'react';
import { getTransactions } from '../services/api';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, Filter, Building2, Smartphone, Edit2, Check, X } from 'lucide-react';

interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  category: string;
  source: 'bank' | 'mpesa';
  suggested?: boolean;
}

export function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSource, setFilterSource] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editCategory, setEditCategory] = useState('');

  // Mock transactions data - KSh amounts
const [transactions, setTransactions] = useState<Transaction[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);


useEffect(() => {
  const loadTransactions = async () => {
    try {
      const response = await getTransactions();

      // WsResponse structure → { header, body }
      const backendTransactions = response.data.body;

      // Map backend → UI format
      const mapped = backendTransactions.map((t: any) => ({
        id: t.id,
        date: t.transactionDate?.split('T')[0], // clean date
        description: t.description,
        amount: t.amount,
        category: t.category,
        source: t.source || 'mpesa', // fallback if missing
        suggested: false,
      }));

      setTransactions(mapped);
    } catch (err: any) {
      const message =
        err.response?.data?.header?.message || 'Failed to load transactions';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  loadTransactions();
}, []);

if (loading) {
  return <div className="p-6">Loading transactions...</div>;
}

if (error) {
  return <div className="p-6 text-red-500">{error}</div>;
}



  const categories = [
    'Food & Dining',
    'Transport',
    'Utilities',
    'Entertainment',
    'Income',
    'Transfer',
    'Shopping',
    'Healthcare',
    'Other',
  ];

  const handleStartEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setEditCategory(transaction.category);
  };

  const handleSaveEdit = (id: number) => {
    setTransactions(
      transactions.map((t) =>
        t.id === id ? { ...t, category: editCategory, suggested: false } : t
      )
    );
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditCategory('');
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      searchTerm === '' ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSource = filterSource === 'all' || t.source === filterSource;
    const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
    return matchesSearch && matchesSource && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:pt-20">
      <h1 className="mb-6">Transactions</h1>

      {/* Search & Filter Bar */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterSource} onValueChange={setFilterSource}>
            <SelectTrigger>
              <SelectValue placeholder="All Sources" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="bank">Bank Only</SelectItem>
              <SelectItem value="mpesa">M-Pesa Only</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.map((transaction) => {
          const isEditing = editingId === transaction.id;
          return (
            <Card key={transaction.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg ${
                    transaction.source === 'bank' ? 'bg-blue-100' : 'bg-green-100'
                  }`}
                >
                  {transaction.source === 'bank' ? (
                    <Building2 className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Smartphone className="w-5 h-5 text-green-600" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex-1">
                      <h4 className="mb-1">{transaction.description}</h4>
                      <p className="text-gray-500 text-sm">{transaction.date}</p>
                    </div>
                    <p
                      className={`ml-4 ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-gray-900'
                      }`}
                    >
                      {transaction.amount > 0 ? '+' : ''}KSh{Math.abs(transaction.amount).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    {isEditing ? (
                      <>
                        <Select value={editCategory} onValueChange={setEditCategory}>
                          <SelectTrigger className="w-48">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleSaveEdit(transaction.id)}
                        >
                          <Check className="w-4 h-4 text-green-600" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={handleCancelEdit}>
                          <X className="w-4 h-4 text-red-600" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Badge variant="secondary">{transaction.category}</Badge>
                        {transaction.suggested && (
                          <Badge className="bg-purple-100 text-purple-800">ML Suggested</Badge>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleStartEdit(transaction)}
                          className="ml-2"
                        >
                          <Edit2 className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredTransactions.length === 0 && (
        <Card className="p-12 text-center">
          <Filter className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="text-gray-600 mb-2">No transactions found</h3>
          <p className="text-gray-500">Try adjusting your filters or search terms</p>
        </Card>
      )}
    </div>
  );
}