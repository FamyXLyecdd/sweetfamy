'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Eye, Check, X, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';

interface Order {
  _id: string;
  orderNumber: string;
  user: { _id: string; username: string; email: string };
  items: Array<{
    _id: string;
    productName: string;
    quantity: number;
    price: number;
    total: number;
    deliveredContent?: string;
  }>;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  notes?: string;
  adminNotes?: string;
  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [processingOrder, setProcessingOrder] = useState(false);
  const [deliveryContent, setDeliveryContent] = useState<Record<string, string>>({});
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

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

  const handleOpenOrder = (order: Order) => {
    setSelectedOrder(order);
    setAdminNotes(order.adminNotes || '');
    
    // Initialize delivery content for each item
    const content: Record<string, string> = {};
    order.items.forEach(item => {
      content[item._id] = item.deliveredContent || '';
    });
    setDeliveryContent(content);
  };

  const handleUpdateOrder = async (status: string) => {
    if (!selectedOrder) return;
    
    setProcessingOrder(true);
    
    try {
      const items = Object.entries(deliveryContent).map(([itemId, content]) => ({
        itemId,
        deliveredContent: content,
      }));

      const res = await fetch(`/api/orders/${selectedOrder._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          adminNotes,
          items,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to update order');
      }

      setSelectedOrder(null);
      fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
    } finally {
      setProcessingOrder(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'warning' | 'info' | 'success' | 'error'> = {
      pending: 'warning',
      processing: 'info',
      completed: 'success',
      cancelled: 'error',
      refunded: 'error',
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
      <h1 className="font-cyber text-3xl text-white mb-8">ORDERS</h1>

      <Card className="overflow-hidden">
        {orders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingCart className="w-16 h-16 text-zzz-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zzz-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Order #</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Customer</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Amount</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Items</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Status</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Date</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zzz-gray-700">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-zzz-gray-800/50">
                    <td className="px-4 py-3 text-white font-mono">{order.orderNumber}</td>
                    <td className="px-4 py-3">
                      <p className="text-white">{order.user?.username}</p>
                      <p className="text-sm text-gray-400">{order.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-zzz-accent font-cyber">
                      ${order.totalAmount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-gray-300">{order.items.length}</td>
                    <td className="px-4 py-3">{getStatusBadge(order.status)}</td>
                    <td className="px-4 py-3 text-gray-400 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleOpenOrder(order)}
                        className="p-2 text-gray-400 hover:text-white"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Order Details Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order #${selectedOrder?.orderNumber}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
            {/* Customer Info */}
            <div className="p-4 bg-zzz-gray-800 rounded">
              <h4 className="text-sm text-gray-400 mb-2">Customer</h4>
              <p className="text-white">{selectedOrder.user?.username}</p>
              <p className="text-gray-400">{selectedOrder.user?.email}</p>
            </div>

            {/* Order Items */}
            <div>
              <h4 className="font-cyber text-lg text-white mb-4">Items</h4>
              <div className="space-y-4">
                {selectedOrder.items.map((item) => (
                  <div key={item._id} className="p-4 bg-zzz-gray-800 rounded">
                    <div className="flex justify-between mb-2">
                      <p className="text-white font-medium">{item.productName}</p>
                      <p className="text-zzz-accent">${item.total.toFixed(2)}</p>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                    
                    {/* Delivery Content Input */}
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">
                        Delivered Content
                      </label>
                      <textarea
                        value={deliveryContent[item._id] || ''}
                        onChange={(e) => setDeliveryContent({
                          ...deliveryContent,
                          [item._id]: e.target.value,
                        })}
                        className="w-full bg-zzz-gray-900 border border-zzz-accent/30 rounded px-3 py-2 text-white text-sm font-mono"
                        placeholder="Enter delivery content (account details, codes, etc.)"
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Notes */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Admin Notes</label>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                className="w-full bg-zzz-gray-800 border border-zzz-accent/30 rounded px-4 py-3 text-white"
                placeholder="Internal notes..."
                rows={2}
              />
            </div>

            {/* Total */}
            <div className="flex justify-between items-center p-4 bg-zzz-gray-800 rounded">
              <span className="text-gray-400">Total</span>
              <span className="font-cyber text-2xl text-zzz-accent">
                ${selectedOrder.totalAmount.toFixed(2)}
              </span>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Current Status:</span>
              {getStatusBadge(selectedOrder.status)}
            </div>

            {/* Action Buttons */}
            {selectedOrder.status === 'pending' && (
              <div className="flex space-x-4">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => handleUpdateOrder('processing')}
                  loading={processingOrder}
                >
                  <Clock className="w-5 h-5 mr-2" />
                  Mark Processing
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => handleUpdateOrder('completed')}
                  loading={processingOrder}
                >
                  <Check className="w-5 h-5 mr-2" />
                  Complete Order
                </Button>
              </div>
            )}

            {selectedOrder.status === 'processing' && (
              <div className="flex space-x-4">
                <Button
                  variant="danger"
                  className="flex-1"
                  onClick={() => handleUpdateOrder('cancelled')}
                  loading={processingOrder}
                >
                  <X className="w-5 h-5 mr-2" />
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => handleUpdateOrder('completed')}
                  loading={processingOrder}
                >
                  <Check className="w-5 h-5 mr-2" />
                  Complete Order
                </Button>
              </div>
            )}

            {selectedOrder.status === 'completed' && (
              <div className="text-center text-green-400 py-4">
                <Check className="w-8 h-8 mx-auto mb-2" />
                Order Completed
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
