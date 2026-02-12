import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate, Outlet, useLocation } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { OnboardingPage } from './components/OnboardingPage';
import { DashboardPage } from './components/DashboardPage';
import { TransactionsPage } from './components/TransactionsPage';
import { BudgetingGoalsPage } from './components/BudgetingGoalsPage';
import { ReportsPage } from './components/ReportsPage';
import { NavigationBar } from './components/NavigationBar';
import {
  TransactionNotification,
  Transaction,
} from './components/TransactionNotification';
import { TransactionDetailView } from './components/TransactionDetailView';
import { completeOnboarding, me, ApiResponse, UserProfile } from './services/api';

const AppLayout = ({ onLogout, onSimulateTransaction, budgetHealth, transactions, onViewTransaction }) => {
  const location = useLocation();
  const currentPage = location.pathname.substring(1);

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar currentPage={currentPage} onLogout={onLogout} />
      <main className="pb-20">
        <Outlet />
      </main>
    </div>
  );
};

const ProtectedRoute = ({ isAuthenticated, isOnboarded, children, authChecked }) => {
  if (!authChecked) return null; // wait until auth status is determined

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isOnboarded) return <Navigate to="/onboarding" replace />;

  return children;
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const [currentTransaction, setCurrentTransaction] = useState<Transaction | null>(null);
  const [showTransactionDetail, setShowTransactionDetail] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgetHealth, setBudgetHealth] = useState({
    status: 'good' as 'good' | 'warning' | 'critical',
    spent: 195000,
    total: 286000,
    percentage: 68.2,
  });

  const navigate = useNavigate();

/** ----------------------
 * AUTH SYNC ON APP LOAD
 * ---------------------- */
useEffect(() => {
  const checkAuth = async () => {
    try {
      const response = await me();
      const data = response.data.body;

      setIsAuthenticated(true);

      // Prefer backend truth, fallback to localStorage
      const onboarded =
        data.onboarded ??
        localStorage.getItem("onboarded") === "true";

      setIsOnboarded(onboarded);
    } catch (err) {
      setIsAuthenticated(false);
      setIsOnboarded(false);
      localStorage.removeItem('token');
    } finally {
      setAuthChecked(true);
    }
  };

  checkAuth();
}, []);


  /** ----------------------
   * INITIAL TRANSACTIONS LOAD
   * ---------------------- */
  useEffect(() => {
    if (isAuthenticated && isOnboarded) {
      loadInitialTransactions();
    }
  }, [isAuthenticated, isOnboarded]);

  const loadInitialTransactions = () => {
    const mockTransactions: Transaction[] = [
      {
        id: '1',
        type: 'sent',
        amount: 250,
        recipient: 'Naivas Supermarket',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        code: 'RM74KJ3PLQ',
      },
      {
        id: '2',
        type: 'received',
        amount: 1500,
        sender: 'John Kamau',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        code: 'RM73HG2MNP',
      },
    ];
    setTransactions(mockTransactions);
  };

  /** ----------------------
   * LOGIN / LOGOUT HANDLERS
   * ---------------------- */
// App.tsx
// App.tsx
const handleLogin = (token: string, onboarded: boolean) => {
  try {
    console.log("Token received:", token);

    localStorage.setItem('token', token);
    localStorage.setItem('onboarded', String(onboarded));

    setIsAuthenticated(true);
    setIsOnboarded(onboarded);

    navigate(onboarded ? '/dashboard' : '/onboarding');
  } catch (err) {
    console.error("Login sync failed:", err);
  }
};


  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('onboarded');
    setIsAuthenticated(false);
    setIsOnboarded(false);
    setTransactions([]);
    navigate('/');
  };

const handleCompleteOnboarding = () => {
  localStorage.setItem('onboarded', 'true');
  setIsOnboarded(true);
  loadInitialTransactions();
  navigate('/dashboard');

  setTimeout(() => {
    simulateIncomingTransaction();
  }, 3000);
};


  /** ----------------------
   * TRANSACTION HANDLERS
   * ---------------------- */
  const simulateIncomingTransaction = () => {
    const transactionTypes = [
      { type: 'sent' as const, amount: 500, recipient: 'Artcaffé', category: 'Food & Dining' },
      { type: 'withdrawal' as const, amount: 1000, recipient: 'ATM Withdrawal', category: 'Cash Withdrawal' },
      { type: 'sent' as const, amount: 250, recipient: 'Uber', category: 'Transport' },
      { type: 'sent' as const, amount: 150, recipient: 'Mama Mboga', category: 'Food & Dining' },
      { type: 'received' as const, amount: 2000, sender: 'Jane Wanjiru', category: 'Income' },
    ];

    const randomTransaction = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: randomTransaction.type,
      amount: randomTransaction.amount,
      recipient: 'recipient' in randomTransaction ? randomTransaction.recipient : undefined,
      sender: 'sender' in randomTransaction ? randomTransaction.sender : undefined,
      timestamp: new Date(),
      code: 'RM' + Math.random().toString(36).substr(2, 8).toUpperCase(),
      category: randomTransaction.category,
    };

    setCurrentTransaction(newTransaction);
  };

  const handleDismissNotification = () => {
    if (currentTransaction) {
      setTransactions((prev) => [currentTransaction, ...prev]);
      if (currentTransaction.type === 'sent' || currentTransaction.type === 'withdrawal') {
        const newSpent = budgetHealth.spent + currentTransaction.amount;
        const newPercentage = (newSpent / budgetHealth.total) * 100;
        let newStatus: 'good' | 'warning' | 'critical' = 'good';
        if (newPercentage >= 90) newStatus = 'critical';
        else if (newPercentage >= 75) newStatus = 'warning';
        setBudgetHealth({ ...budgetHealth, spent: newSpent, percentage: newPercentage, status: newStatus });
      }
    }
    setCurrentTransaction(null);
  };

  const handleAcceptNotification = () => {
    if (currentTransaction) {
      setTransactions((prev) => [currentTransaction, ...prev]);
      if (currentTransaction.type === 'sent' || currentTransaction.type === 'withdrawal') {
        const newSpent = budgetHealth.spent + currentTransaction.amount;
        const newPercentage = (newSpent / budgetHealth.total) * 100;
        let newStatus: 'good' | 'warning' | 'critical' = 'good';
        if (newPercentage >= 90) newStatus = 'critical';
        else if (newPercentage >= 75) newStatus = 'warning';
        setBudgetHealth({ ...budgetHealth, spent: newSpent, percentage: newPercentage, status: newStatus });
      }
      setSelectedTransaction(currentTransaction);
      setCurrentTransaction(null);
      setShowTransactionDetail(true);
    }
  };

  const handleViewTransactionDetail = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowTransactionDetail(true);
  };

  const handleBackFromDetail = () => {
    setShowTransactionDetail(false);
    setSelectedTransaction(null);
  };

  /** ----------------------
   * RENDER
   * ---------------------- */
  if (showTransactionDetail && selectedTransaction) {
    return <TransactionDetailView transaction={selectedTransaction} onBack={handleBackFromDetail} />;
  }

  return (
    <>
      <TransactionNotification
        transaction={currentTransaction}
        onDismiss={handleDismissNotification}
        onAccept={handleAcceptNotification}
      />
      <Routes>
        <Route
          path="/"
          element={<LandingPage onLogin={() => navigate('/login')} onSignUp={() => navigate('/signup')} />}
        />
        <Route
          path="/login"
          element={<LoginPage onLogin={handleLogin} onSignUp={() => navigate('/signup')} />}
        />
        <Route
          path="/signup"
          element={<SignUpPage onSignUp={() => navigate('/login')} onLogin={() => navigate('/login')} />}
        />
        <Route path="/onboarding" element={<OnboardingPage onComplete={handleCompleteOnboarding} />} />

        <Route
          path="/"
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              isOnboarded={isOnboarded}
              authChecked={authChecked}
            >
              <AppLayout
                onLogout={handleLogout}
                onSimulateTransaction={simulateIncomingTransaction}
                budgetHealth={budgetHealth}
                transactions={transactions}
                onViewTransaction={handleViewTransactionDetail}
              />
            </ProtectedRoute>
          }
        >
          <Route
            path="dashboard"
            element={
              <DashboardPage
                budgetHealth={budgetHealth}
                transactions={transactions}
                onSimulateTransaction={simulateIncomingTransaction}
                onViewTransaction={handleViewTransactionDetail}
              />
            }
          />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="budgeting" element={<BudgetingGoalsPage />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>
      </Routes>
    </>
  );
}
