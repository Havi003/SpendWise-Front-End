import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone } from 'lucide-react';
import { Card } from './ui/card';

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'withdrawal' | 'deposit';
  amount: number;
  recipient?: string;
  sender?: string;
  timestamp: Date;
  code: string;
  balance?: number;
  category?: string;
}

interface TransactionNotificationProps {
  transaction: Transaction | null;
  onDismiss: () => void;
  onAccept: () => void;
}

export function TransactionNotification({
  transaction,
  onDismiss,
  onAccept,
}: TransactionNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (transaction) {
      setIsVisible(true);
      // Auto-dismiss after 5 seconds
      const timer = setTimeout(() => {
        handleDismiss();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [transaction]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(onDismiss, 300);
  };

  const handleAccept = () => {
    setIsVisible(false);
    setTimeout(onAccept, 300);
  };

  if (!transaction) return null;

  const formatAmount = (amount: number) => {
    return `Ksh${amount.toFixed(2)}`;
  };

  const getTransactionMessage = () => {
    switch (transaction.type) {
      case 'sent':
        return `${transaction.code} Confirmed. ${formatAmount(transaction.amount)} sent to ${transaction.recipient}`;
      case 'received':
        return `${transaction.code} Confirmed. ${formatAmount(transaction.amount)} received from ${transaction.sender}`;
      case 'withdrawal':
        return `${transaction.code} Confirmed. You have withdrawn ${formatAmount(transaction.amount)}`;
      case 'deposit':
        return `${transaction.code} Confirmed. ${formatAmount(transaction.amount)} deposited to your account`;
      default:
        return 'Transaction confirmed';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed top-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-96"
        >
          <Card className="p-4 shadow-2xl border-2 border-green-300 bg-white">
            <div className="flex gap-3">
              <div className="flex-shrink-0 p-2 bg-green-100 rounded-lg h-fit">
                <Smartphone className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-semibold text-gray-900 text-sm">M-PESA Transaction</p>
                  <button
                    onClick={handleDismiss}
                    className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 mb-1 break-words">
                  {getTransactionMessage()}
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  {transaction.timestamp.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })}
                </p>
                <button
                  onClick={handleAccept}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View in Dashboard →
                </button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}