'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Wallet, Plus, Clock, Check, X, ArrowUpRight, ArrowDownLeft, CreditCard, ChevronRight } from 'lucide-react';

interface Transaction {
  _id: string;
  type: 'deposit' | 'purchase' | 'refund' | 'admin_add' | 'admin_remove';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  createdAt: string;
}

export default function WalletPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [walletData, setWalletData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [depositMethod, setDepositMethod] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMounted(true);
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchWalletData();
    }
  }, [status]);

  const fetchWalletData = async () => {
    try {
      const res = await fetch('/api/wallet');
      const data = await res.json();
      setWalletData(data);
    } catch (error) {
      console.error('Error fetching wallet data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/deposits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(depositAmount),
          method: depositMethod,
          transactionId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create deposit request');
      }

      setSuccess('Deposit request submitted successfully!');
      setShowDepositModal(false);
      setDepositAmount('');
      setDepositMethod('');
      setTransactionId('');
      fetchWalletData();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'admin_add':
      case 'refund':
        return <ArrowDownLeft className="w-5 h-5 text-[#c8e600]" />;
      case 'purchase':
      case 'admin_remove':
        return <ArrowUpRight className="w-5 h-5 text-[#e63946]" />;
      default:
        return <Wallet className="w-5 h-5 text-[#808080]" />;
    }
  };

  const getTransactionColor = (amount: number) => {
    return amount >= 0 ? 'text-[#c8e600]' : 'text-[#e63946]';
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="skeleton-text w-48 h-10 mb-8" />
          <div className="skeleton h-48 rounded-2xl mb-8" />
          <div className="skeleton h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className={`flex items-center gap-2 text-sm text-[#808080] mb-4 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#e63946]">Wallet</span>
        </div>
        
        <h1 className={`font-display text-4xl text-white mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          My <span className="text-[#e63946]">Wallet</span>
        </h1>

        {success && (
          <div className="mb-6 p-4 bg-[#c8e600]/10 border-2 border-[#c8e600]/30 rounded-2xl text-[#c8e600] flex items-center gap-2 animate-fade-in">
            <Check className="w-5 h-5" />
            <span>{success}</span>
          </div>
        )}

        {/* Balance Card */}
        <div className={`zzz-card p-8 mb-8 relative overflow-hidden hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#e63946]/10 rounded-full blur-3xl animate-pulse" />
          
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-[#808080] mb-2 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#e63946]" />
                Available Balance
              </p>
              <p className="font-display text-5xl text-[#c8e600]">
                ${(session?.user as any)?.balance?.toFixed(2) || '0.00'}
              </p>
              {walletData?.pendingDeposits > 0 && (
                <p className="text-sm text-[#c8e600] mt-3 flex items-center gap-2 animate-pulse">
                  <Clock className="w-4 h-4" />
                  {walletData.pendingDeposits} pending deposit(s)
                </p>
              )}
            </div>
            <button
              onClick={() => setShowDepositModal(true)}
              className="zzz-btn zzz-btn-primary flex items-center gap-2 hover-scale"
            >
              <Plus className="w-5 h-5" />
              Add Funds
            </button>
          </div>
        </div>

        {/* Transaction History */}
        <div className={`zzz-card overflow-hidden ${mounted ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
          <div className="p-5 border-b-2 border-[#404040]">
            <h2 className="font-display text-xl text-white">Transaction History</h2>
          </div>

          {walletData?.transactions?.length === 0 ? (
            <div className="p-12 text-center">
              <Wallet className="w-20 h-20 text-[#404040] mx-auto mb-4" />
              <p className="text-[#808080] mb-2">No transactions yet</p>
              <p className="text-[#606060] text-sm">Your transaction history will appear here</p>
            </div>
          ) : (
            <div className="divide-y-2 divide-[#404040]">
              {walletData?.transactions?.map((tx: Transaction, index: number) => (
                <div
                  key={tx._id}
                  className={`p-5 flex items-center justify-between hover:bg-[#2d2d2d]/50 transition-all duration-300 hover:pl-7 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#1a1a1a] rounded-xl border-2 border-[#404040]">
                      {getTransactionIcon(tx.type)}
                    </div>
                    <div>
                      <p className="text-white font-bold">{tx.description}</p>
                      <p className="text-sm text-[#808080]">
                        {new Date(tx.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${getTransactionColor(tx.amount)}`}>
                      {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                    </p>
                    <p className="text-sm text-[#808080]">
                      Balance: ${tx.balanceAfter.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowDepositModal(false)}
          />
          
          <div className="relative bg-[#1a1a1a] border-3 border-[#404040] rounded-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl text-white">Add Funds</h3>
              <button
                onClick={() => setShowDepositModal(false)}
                className="p-2 text-[#808080] hover:text-white rounded-lg hover:bg-[#2d2d2d] transition-all hover:rotate-90 duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleDeposit} className="space-y-5">
              {error && (
                <div className="p-4 bg-[#e63946]/10 border-2 border-[#e63946]/30 rounded-xl text-[#e63946] text-sm animate-shake">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-white font-bold text-sm mb-2">
                  Amount ($)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="Enter amount"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  required
                  className="zzz-input w-full"
                />
              </div>

              <div>
                <label className="block text-white font-bold text-sm mb-2">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['PayPal', 'Crypto', 'GCash', 'Bank Transfer'].map((method, index) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setDepositMethod(method)}
                      className={`p-4 border-2 rounded-xl text-center transition-all duration-300 hover-scale ${
                        depositMethod === method
                          ? 'border-[#e63946] bg-[#e63946]/10 text-white'
                          : 'border-[#404040] text-[#808080] hover:border-[#e63946]/50 hover:text-white'
                      }`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-bold text-sm mb-2">
                  Transaction ID / Reference (optional)
                </label>
                <input
                  type="text"
                  placeholder="Enter transaction ID"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  className="zzz-input w-full"
                />
              </div>

              <div className="p-4 bg-[#2d2d2d] rounded-xl border-2 border-[#404040]">
                <p className="text-sm text-[#808080]">
                  <strong className="text-white">Note:</strong> After submitting, please send the payment to our account. 
                  Your balance will be updated once the admin confirms the payment.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDepositModal(false)}
                  className="flex-1 zzz-btn zzz-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !depositAmount || !depositMethod}
                  className="flex-1 zzz-btn zzz-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
