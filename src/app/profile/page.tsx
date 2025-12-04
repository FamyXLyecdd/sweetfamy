'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Mail, 
  Calendar, 
  Shield, 
  Wallet, 
  ShoppingBag, 
  TrendingUp,
  Lock,
  Save,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'security'>('profile');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  // Password change form
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Stats
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    memberSince: ''
  });

  useEffect(() => {
    setMounted(true);
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      fetchStats();
    }
  }, [session]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      const orders = data.orders || [];
      
      setStats({
        totalOrders: orders.length,
        totalSpent: orders.reduce((sum: number, order: any) => sum + (order.totalPrice || 0), 0),
        memberSince: new Date((session?.user as any)?.createdAt || Date.now()).toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric'
        })
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'New password must be at least 6 characters' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/user/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: 'Password updated successfully!' });
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to update password' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || !mounted) {
    return (
      <main className="min-h-screen bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="zzz-card p-8">
            <div className="skeleton skeleton-title w-48 mb-6" />
            <div className="space-y-4">
              <div className="skeleton h-20" />
              <div className="skeleton h-20" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!session) {
    return null;
  }

  const user = session.user as any;

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className={`mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <h1 className="zzz-title text-3xl">MY <span className="text-[#e63946]">PROFILE</span></h1>
          <p className="text-[#808080] mt-2">Manage your account settings and security</p>
        </div>

        {/* Profile Card */}
        <div className={`zzz-card p-6 mb-6 ${mounted ? 'animate-fade-in-up stagger-1' : 'opacity-0'}`}>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-[#e63946] rounded-2xl flex items-center justify-center text-white text-3xl font-bold border-3 border-[#404040]">
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
              <p className="text-[#808080] flex items-center justify-center sm:justify-start gap-2">
                <Mail className="w-4 h-4" />
                {user.email}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  user.role === 'admin' 
                    ? 'bg-[#e63946]/20 text-[#e63946] border border-[#e63946]' 
                    : 'bg-[#c8e600]/20 text-[#c8e600] border border-[#c8e600]'
                }`}>
                  <Shield className="w-3 h-3 inline mr-1" />
                  {user.role === 'admin' ? 'Admin' : 'Member'}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#2d2d2d] text-[#b0b0b0]">
                  <Calendar className="w-3 h-3 inline mr-1" />
                  Member since {stats.memberSince}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {[
            { icon: Wallet, label: 'Balance', value: `$${user.balance?.toFixed(2) || '0.00'}`, color: '#c8e600', delay: 'stagger-2' },
            { icon: ShoppingBag, label: 'Total Orders', value: stats.totalOrders.toString(), color: '#e63946', delay: 'stagger-3' },
            { icon: TrendingUp, label: 'Total Spent', value: `$${stats.totalSpent.toFixed(2)}`, color: '#ff6b35', delay: 'stagger-4' },
          ].map((stat, i) => (
            <div 
              key={i} 
              className={`zzz-card p-5 hover-lift ${mounted ? `animate-fade-in-up ${stat.delay}` : 'opacity-0'}`}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${stat.color}20`, border: `2px solid ${stat.color}` }}
                >
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-[#808080] text-sm">{stat.label}</p>
                  <p className="text-white text-xl font-bold">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className={`zzz-tabs mb-6 ${mounted ? 'animate-fade-in stagger-5' : 'opacity-0'}`}>
          <button 
            className={`zzz-tab ${activeTab === 'profile' ? 'zzz-tab-active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User className="w-4 h-4" />
            Profile
          </button>
          <button 
            className={`zzz-tab ${activeTab === 'security' ? 'zzz-tab-active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Lock className="w-4 h-4" />
            Security
          </button>
        </div>

        {/* Tab Content */}
        <div className={`zzz-card p-6 ${mounted ? 'animate-fade-in-up stagger-6' : 'opacity-0'}`}>
          {activeTab === 'profile' && (
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Account Information</h3>
              
              <div className="space-y-4">
                <div className="zzz-input-group">
                  <label className="zzz-label">Username</label>
                  <div className="zzz-input bg-[#1a1a1a] cursor-not-allowed flex items-center gap-2">
                    <User className="w-4 h-4 text-[#808080]" />
                    <span className="text-[#b0b0b0]">{user.name}</span>
                  </div>
                  <p className="text-[#606060] text-xs mt-1">Username cannot be changed</p>
                </div>

                <div className="zzz-input-group">
                  <label className="zzz-label">Email Address</label>
                  <div className="zzz-input bg-[#1a1a1a] cursor-not-allowed flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#808080]" />
                    <span className="text-[#b0b0b0]">{user.email}</span>
                  </div>
                  <p className="text-[#606060] text-xs mt-1">Contact support to change your email</p>
                </div>

                <div className="zzz-input-group">
                  <label className="zzz-label">Account Role</label>
                  <div className="zzz-input bg-[#1a1a1a] cursor-not-allowed flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#808080]" />
                    <span className="text-[#b0b0b0] capitalize">{user.role}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Change Password</h3>
              
              {message && (
                <div className={`p-4 rounded-xl mb-4 flex items-center gap-2 ${
                  message.type === 'success' 
                    ? 'bg-green-500/10 border border-green-500/30 text-green-400' 
                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                }`}>
                  {message.type === 'success' 
                    ? <CheckCircle className="w-5 h-5" /> 
                    : <AlertCircle className="w-5 h-5" />
                  }
                  {message.text}
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div className="zzz-input-group">
                  <label className="zzz-label">Current Password</label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      className="zzz-input pr-10"
                      placeholder="Enter current password"
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#808080] hover:text-white"
                    >
                      {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="zzz-input-group">
                  <label className="zzz-label">New Password</label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      className="zzz-input pr-10"
                      placeholder="Enter new password"
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#808080] hover:text-white"
                    >
                      {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="zzz-input-group">
                  <label className="zzz-label">Confirm New Password</label>
                  <input
                    type="password"
                    className="zzz-input"
                    placeholder="Confirm new password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="zzz-btn zzz-btn-primary w-full hover-lift"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Update Password
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
