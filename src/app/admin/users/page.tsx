'use client';

import { useState, useEffect } from 'react';
import { Users, Search, Edit, Wallet } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';

interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  balance: number;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [balanceAmount, setBalanceAmount] = useState('');
  const [balanceAction, setBalanceAction] = useState<'add' | 'remove'>('add');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdjustBalance = async () => {
    if (!selectedUser || !balanceAmount) return;
    
    setProcessing(true);
    
    try {
      const amount = parseFloat(balanceAmount);
      const res = await fetch(`/api/admin/users/${selectedUser._id}/balance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: balanceAction === 'remove' ? -amount : amount,
        }),
      });

      if (res.ok) {
        setSelectedUser(null);
        setBalanceAmount('');
        fetchUsers();
      }
    } catch (error) {
      console.error('Error adjusting balance:', error);
    } finally {
      setProcessing(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="zzz-loading" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-cyber text-3xl text-white mb-8">USERS</h1>

      <div className="mb-6">
        <Input
          placeholder="Search users..."
          icon={<Search className="w-5 h-5" />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Card className="overflow-hidden">
        {filteredUsers.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="w-16 h-16 text-zzz-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No users found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zzz-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">User</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Email</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Role</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Balance</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Joined</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zzz-gray-700">
                {filteredUsers.map((user) => (
                  <tr key={user._id} className="hover:bg-zzz-gray-800/50">
                    <td className="px-4 py-3 text-white font-medium">{user.username}</td>
                    <td className="px-4 py-3 text-gray-300">{user.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant={user.role === 'admin' ? 'accent' : 'default'}>
                        {user.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-zzz-accent font-cyber">
                      ${user.balance.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="p-2 text-gray-400 hover:text-white"
                      >
                        <Wallet className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Adjust Balance Modal */}
      <Modal
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title="Adjust User Balance"
        size="sm"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="p-4 bg-zzz-gray-800 rounded">
              <p className="text-sm text-gray-400">User</p>
              <p className="text-white font-medium">{selectedUser.username}</p>
              <p className="text-sm text-gray-400">{selectedUser.email}</p>
            </div>

            <div className="p-4 bg-zzz-gray-800 rounded">
              <p className="text-sm text-gray-400">Current Balance</p>
              <p className="font-cyber text-2xl text-zzz-accent">
                ${selectedUser.balance.toFixed(2)}
              </p>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setBalanceAction('add')}
                className={`flex-1 py-2 rounded font-medium ${
                  balanceAction === 'add'
                    ? 'bg-green-500/20 text-green-400 border border-green-500'
                    : 'bg-zzz-gray-800 text-gray-400 border border-zzz-gray-700'
                }`}
              >
                Add
              </button>
              <button
                onClick={() => setBalanceAction('remove')}
                className={`flex-1 py-2 rounded font-medium ${
                  balanceAction === 'remove'
                    ? 'bg-red-500/20 text-red-400 border border-red-500'
                    : 'bg-zzz-gray-800 text-gray-400 border border-zzz-gray-700'
                }`}
              >
                Remove
              </button>
            </div>

            <Input
              label="Amount"
              type="number"
              min="0"
              step="0.01"
              value={balanceAmount}
              onChange={(e) => setBalanceAmount(e.target.value)}
              placeholder="Enter amount"
            />

            <Button
              variant="primary"
              className="w-full"
              onClick={handleAdjustBalance}
              loading={processing}
              disabled={!balanceAmount}
            >
              {balanceAction === 'add' ? 'Add' : 'Remove'} ${balanceAmount || '0.00'}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
