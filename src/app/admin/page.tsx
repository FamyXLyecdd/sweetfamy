'use client';

import { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import { Package, ShoppingCart, Users, Wallet, TrendingUp, Clock } from 'lucide-react';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  totalRevenue: number;
  pendingOrders: number;
  pendingDeposits: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    pendingDeposits: 0,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch orders
      const ordersRes = await fetch('/api/orders?limit=5');
      const ordersData = await ordersRes.json();
      
      // Fetch deposits
      const depositsRes = await fetch('/api/deposits?status=pending');
      const depositsData = await depositsRes.json();

      // Fetch products count
      const productsRes = await fetch('/api/products?limit=1');
      const productsData = await productsRes.json();

      setStats({
        totalProducts: productsData.pagination?.total || 0,
        totalOrders: ordersData.pagination?.total || 0,
        totalUsers: 0, // Would need a users endpoint
        totalRevenue: ordersData.orders?.reduce((sum: number, o: any) => 
          o.status === 'completed' ? sum + o.totalAmount : sum, 0) || 0,
        pendingOrders: ordersData.orders?.filter((o: any) => o.status === 'pending').length || 0,
        pendingDeposits: depositsData.pagination?.total || 0,
      });

      setRecentOrders(ordersData.orders || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-zzz-accent' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'text-zzz-purple' },
    { label: 'Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: TrendingUp, color: 'text-green-400' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: Clock, color: 'text-yellow-400' },
    { label: 'Pending Deposits', value: stats.pendingDeposits, icon: Wallet, color: 'text-zzz-pink' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="zzz-loading" />
      </div>
    );
  }

  return (
    <div>
      <h1 className={`font-cyber text-3xl text-white mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        DASHBOARD
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index} 
              className={`p-4 hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.1 + index * 0.05}s` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className={`font-cyber text-2xl ${stat.color}`}>{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color} opacity-50`} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders */}
      <Card className={`overflow-hidden ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
        <div className="p-4 border-b border-zzz-gray-700">
          <h2 className="font-cyber text-xl text-white">Recent Orders</h2>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            No orders yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zzz-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Order #</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Customer</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Amount</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Status</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zzz-gray-700">
                {recentOrders.map((order, index) => (
                  <tr 
                    key={order._id} 
                    className={`hover:bg-zzz-gray-800/50 transition-colors ${mounted ? 'animate-fade-in' : 'opacity-0'}`}
                    style={{ animationDelay: `${0.5 + index * 0.05}s` }}
                  >
                    <td className="px-4 py-3 text-white font-mono">{order.orderNumber}</td>
                    <td className="px-4 py-3 text-gray-300">{order.user?.username || 'Unknown'}</td>
                    <td className="px-4 py-3 text-zzz-accent font-cyber">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs rounded ${
                        order.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        order.status === 'processing' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
