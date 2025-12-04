'use client';

import { useState, useEffect } from 'react';
import { Wallet, Check, X, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';

interface Deposit {
  _id: string;
  user: { _id: string; username: string; email: string };
  amount: number;
  method: string;
  transactionId?: string;
  status: string;
  proof?: string;
  adminNotes?: string;
  processedBy?: { username: string };
  processedAt?: string;
  createdAt: string;
}

export default function AdminDepositsPage() {
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDeposit, setSelectedDeposit] = useState<Deposit | null>(null);
  const [processing, setProcessing] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    fetchDeposits();
  }, []);

  const fetchDeposits = async () => {
    try {
      const res = await fetch('/api/deposits');
      const data = await res.json();
      setDeposits(data.deposits || []);
    } catch (error) {
      console.error('Error fetching deposits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDeposit = (deposit: Deposit) => {
    setSelectedDeposit(deposit);
    setAdminNotes(deposit.adminNotes || '');
  };

  const handleProcessDeposit = async (action: 'approve' | 'reject') => {
    if (!selectedDeposit) return;
    
    setProcessing(true);
    
    try {
      const res = await fetch(`/api/deposits/${selectedDeposit._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          adminNotes,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to process deposit');
      }

      setSelectedDeposit(null);
      fetchDeposits();
    } catch (error) {
      console.error('Error processing deposit:', error);
    } finally {
      setProcessing(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'warning' | 'success' | 'error'> = {
      pending: 'warning',
      approved: 'success',
      rejected: 'error',
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="zzz-loading" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-cyber text-3xl text-white mb-8">DEPOSITS</h1>

      <Card className="overflow-hidden">
        {deposits.length === 0 ? (
          <div className="p-12 text-center">
            <Wallet className="w-16 h-16 text-zzz-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No deposit requests</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zzz-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">User</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Amount</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Method</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Transaction ID</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Status</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Date</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zzz-gray-700">
                {deposits.map((deposit) => (
                  <tr key={deposit._id} className="hover:bg-zzz-gray-800/50">
                    <td className="px-4 py-3">
                      <p className="text-white">{deposit.user?.username}</p>
                      <p className="text-sm text-gray-400">{deposit.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-zzz-accent font-cyber">
                      ${deposit.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-gray-300">{deposit.method}</td>
                    <td className="px-4 py-3 text-gray-300 font-mono text-sm">
                      {deposit.transactionId || '-'}
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(deposit.status)}</td>
                    <td className="px-4 py-3 text-gray-400 text-sm">
                      {new Date(deposit.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {deposit.status === 'pending' ? (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleOpenDeposit(deposit)}
                            className="p-2 text-zzz-accent hover:bg-zzz-gray-700 rounded"
                          >
                            View
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-500 text-sm">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Process Deposit Modal */}
      <Modal
        isOpen={!!selectedDeposit}
        onClose={() => setSelectedDeposit(null)}
        title="Process Deposit"
        size="md"
      >
        {selectedDeposit && (
          <div className="space-y-6">
            {/* Deposit Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-zzz-gray-800 rounded">
                <p className="text-sm text-gray-400">User</p>
                <p className="text-white font-medium">{selectedDeposit.user?.username}</p>
                <p className="text-sm text-gray-400">{selectedDeposit.user?.email}</p>
              </div>
              <div className="p-4 bg-zzz-gray-800 rounded">
                <p className="text-sm text-gray-400">Amount</p>
                <p className="font-cyber text-2xl text-zzz-accent">
                  ${selectedDeposit.amount.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-zzz-gray-800 rounded">
                <p className="text-sm text-gray-400">Payment Method</p>
                <p className="text-white">{selectedDeposit.method}</p>
              </div>
              <div className="p-4 bg-zzz-gray-800 rounded">
                <p className="text-sm text-gray-400">Transaction ID</p>
                <p className="text-white font-mono text-sm">
                  {selectedDeposit.transactionId || 'Not provided'}
                </p>
              </div>
            </div>

            {selectedDeposit.proof && (
              <div className="p-4 bg-zzz-gray-800 rounded">
                <p className="text-sm text-gray-400 mb-2">Proof</p>
                <img 
                  src={selectedDeposit.proof} 
                  alt="Payment proof" 
                  className="max-w-full rounded"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-gray-400 mb-2">Admin Notes</label>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                className="w-full bg-zzz-gray-800 border border-zzz-accent/30 rounded px-4 py-3 text-white"
                placeholder="Optional notes..."
                rows={2}
              />
            </div>

            {selectedDeposit.status === 'pending' && (
              <div className="flex space-x-4">
                <Button
                  variant="danger"
                  className="flex-1"
                  onClick={() => handleProcessDeposit('reject')}
                  loading={processing}
                >
                  <X className="w-5 h-5 mr-2" />
                  Reject
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => handleProcessDeposit('approve')}
                  loading={processing}
                >
                  <Check className="w-5 h-5 mr-2" />
                  Approve
                </Button>
              </div>
            )}

            {selectedDeposit.status !== 'pending' && (
              <div className="text-center py-4">
                {getStatusBadge(selectedDeposit.status)}
                {selectedDeposit.processedAt && (
                  <p className="text-sm text-gray-400 mt-2">
                    Processed on {new Date(selectedDeposit.processedAt).toLocaleString()}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
