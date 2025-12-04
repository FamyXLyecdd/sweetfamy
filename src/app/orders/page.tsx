'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  ChevronRight,
  Eye,
  RefreshCw,
  ShoppingBag,
  X
} from 'lucide-react';

interface OrderItem {
  _id: string;
  product: any;
  productName: string;
  quantity: number;
  price: number;
  total: number;
  deliveredContent?: string;
}

interface Order {
  _id: string;
  orderNumber: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded';
  paymentStatus: string;
  notes?: string;
  createdAt: string;
}

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setMounted(true);
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchOrders();
    }
  }, [status]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return { icon: Clock, color: '#c8e600', bg: 'rgba(200,230,0,0.1)', label: 'Pending' };
      case 'processing':
        return { icon: RefreshCw, color: '#ff6b35', bg: 'rgba(255,107,53,0.1)', label: 'Processing' };
      case 'completed':
        return { icon: CheckCircle, color: '#4ade80', bg: 'rgba(74,222,128,0.1)', label: 'Completed' };
      case 'cancelled':
        return { icon: XCircle, color: '#e63946', bg: 'rgba(230,57,70,0.1)', label: 'Cancelled' };
      case 'refunded':
        return { icon: AlertCircle, color: '#9d4edd', bg: 'rgba(157,78,221,0.1)', label: 'Refunded' };
      default:
        return { icon: Package, color: '#808080', bg: 'rgba(128,128,128,0.1)', label: status };
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="zzz-loading" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <div className="flex items-center gap-2 text-sm text-[#808080] mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#e63946]">My Orders</span>
          </div>
          <h1 className="font-display text-4xl text-white">
            MY <span className="text-[#e63946]">ORDERS</span>
          </h1>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className={`zzz-card p-12 text-center ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <ShoppingBag className="w-20 h-20 text-[#404040] mx-auto mb-4" />
            <h3 className="text-xl text-white font-bold mb-2">No Orders Yet</h3>
            <p className="text-[#808080] mb-6">You haven't made any purchases yet.</p>
            <Link href="/shop" className="zzz-btn zzz-btn-primary">
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const statusConfig = getStatusConfig(order.status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <div 
                  key={order._id}
                  className={`zzz-card overflow-hidden hover-lift cursor-pointer ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                  onClick={() => setSelectedOrder(order)}
                >
                  {/* Order Header */}
                  <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#1a1a1a] rounded-xl border-2 border-[#404040]">
                        <StatusIcon className="w-6 h-6" style={{ color: statusConfig.color }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-white font-bold">#{order.orderNumber}</span>
                          <div 
                            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold uppercase"
                            style={{ background: statusConfig.bg, color: statusConfig.color }}
                          >
                            {statusConfig.label}
                          </div>
                        </div>
                        <p className="text-sm text-[#808080]">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })} • {order.items.length} item(s)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-[#808080] text-sm">Total</p>
                        <p className="text-[#c8e600] font-bold text-xl">${order.totalAmount.toFixed(2)}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#808080]" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setSelectedOrder(null)}
        >
          <div 
            className="zzz-card w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 border-b-2 border-[#404040] flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl text-white">Order #{selectedOrder.orderNumber}</h2>
                <p className="text-[#808080]">
                  {new Date(selectedOrder.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-[#2d2d2d] rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-[#808080]" />
              </button>
            </div>

            {/* Status */}
            <div className="p-6 border-b-2 border-[#404040]">
              {(() => {
                const sc = getStatusConfig(selectedOrder.status);
                const Icon = sc.icon;
                return (
                  <div 
                    className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{ background: sc.bg }}
                  >
                    <Icon className="w-6 h-6" style={{ color: sc.color }} />
                    <span className="font-bold" style={{ color: sc.color }}>{sc.label}</span>
                  </div>
                );
              })()}
            </div>

            {/* Items */}
            <div className="p-6 border-b-2 border-[#404040]">
              <h3 className="font-bold text-white mb-4">Order Items</h3>
              <div className="space-y-3">
                {selectedOrder.items.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl border-2 border-[#404040]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2d2d2d] rounded-lg flex items-center justify-center border-2 border-[#404040]">
                        <Package className="w-5 h-5 text-[#e63946]" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{item.productName}</p>
                        <p className="text-sm text-[#808080]">
                          Qty: {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <p className="text-[#c8e600] font-bold">${item.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivered Content */}
            {selectedOrder.status === 'completed' && (
              <div className="p-6 border-b-2 border-[#404040]">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-[#e63946]" />
                  Delivered Content
                </h3>
                {selectedOrder.items.map((item) => (
                  item.deliveredContent ? (
                    <div key={item._id} className="mb-4">
                      <p className="text-[#808080] text-sm mb-2">{item.productName}</p>
                      <pre className="text-white whitespace-pre-wrap font-mono text-sm bg-[#1a1a1a] p-4 rounded-xl border-2 border-[#404040]">
                        {item.deliveredContent}
                      </pre>
                    </div>
                  ) : null
                ))}
                {!selectedOrder.items.some(i => i.deliveredContent) && (
                  <p className="text-[#808080]">Content will be delivered soon.</p>
                )}
              </div>
            )}

            {/* Total */}
            <div className="p-6 flex justify-between items-center">
              <span className="text-xl text-[#808080]">Total</span>
              <span className="font-display text-3xl text-[#c8e600]">
                ${selectedOrder.totalAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
