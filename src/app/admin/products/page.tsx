'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Package, Eye, EyeOff } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';

interface Category {
  _id: string;
  name: string;
  slug: string;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  stock: number;
  stockType: string;
  isActive: boolean;
  isFeatured: boolean;
  salesCount: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    shortDescription: '',
    price: '',
    originalPrice: '',
    category: '',
    image: '',
    stock: '-1',
    stockType: 'unlimited',
    digitalContent: '',
    deliveryType: 'manual',
    minQuantity: '1',
    maxQuantity: '100',
    isActive: true,
    isFeatured: false,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch('/api/products?includeInactive=true'),
        fetch('/api/categories'),
      ]);

      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();

      setProducts(productsData.products || []);
      setCategories(categoriesData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        shortDescription: '',
        price: product.price.toString(),
        originalPrice: product.originalPrice?.toString() || '',
        category: product.category?._id || '',
        image: '',
        stock: product.stock.toString(),
        stockType: product.stockType,
        digitalContent: '',
        deliveryType: 'manual',
        minQuantity: '1',
        maxQuantity: '100',
        isActive: product.isActive,
        isFeatured: product.isFeatured,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        shortDescription: '',
        price: '',
        originalPrice: '',
        category: '',
        image: '',
        stock: '-1',
        stockType: 'unlimited',
        digitalContent: '',
        deliveryType: 'manual',
        minQuantity: '1',
        maxQuantity: '100',
        isActive: true,
        isFeatured: false,
      });
    }
    setError('');
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const url = editingProduct
        ? `/api/products/${editingProduct._id}`
        : '/api/products';

      const res = await fetch(url, {
        method: editingProduct ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
          stock: parseInt(formData.stock),
          minQuantity: parseInt(formData.minQuantity),
          maxQuantity: parseInt(formData.maxQuantity),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to save product');
      }

      setShowModal(false);
      fetchData();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete product');
      }

      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const toggleActive = async (product: Product) => {
    try {
      await fetch(`/api/products/${product._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !product.isActive }),
      });
      fetchData();
    } catch (error) {
      console.error('Error toggling product:', error);
    }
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
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-cyber text-3xl text-white">PRODUCTS</h1>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-5 h-5 mr-2" />
          Add Product
        </Button>
      </div>

      <Card className="overflow-hidden">
        {products.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-16 h-16 text-zzz-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No products yet</p>
            <Button onClick={() => handleOpenModal()} className="mt-4">
              Create First Product
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zzz-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Product</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Category</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Price</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Stock</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Sales</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Status</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zzz-gray-700">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-zzz-gray-800/50">
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-white font-medium">{product.name}</p>
                        <p className="text-sm text-gray-400">{product.slug}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {product.category?.name || 'Uncategorized'}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-zzz-accent font-cyber">${product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {product.stockType === 'unlimited' ? '∞' : product.stock}
                    </td>
                    <td className="px-4 py-3 text-gray-300">{product.salesCount}</td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-2">
                        <Badge variant={product.isActive ? 'success' : 'error'}>
                          {product.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        {product.isFeatured && <Badge variant="accent">Featured</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => toggleActive(product)}
                          className="p-2 text-gray-400 hover:text-white"
                          title={product.isActive ? 'Hide' : 'Show'}
                        >
                          {product.isActive ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                        </button>
                        <button
                          onClick={() => handleOpenModal(product)}
                          className="p-2 text-gray-400 hover:text-white"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-gray-400 hover:text-red-400"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Product Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
          {error && (
            <div className="p-4 bg-red-500/20 border border-red-500/30 text-red-400 rounded">
              {error}
            </div>
          )}

          <Input
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-zzz-gray-800 border border-zzz-accent/30 rounded px-4 py-3 text-white min-h-[100px]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-zzz-gray-800 border border-zzz-accent/30 rounded px-4 py-3 text-white"
              required
            >
              <option value="">Select Category</option>
              {categories.map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Price ($)"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
            <Input
              label="Original Price ($)"
              type="number"
              step="0.01"
              min="0"
              value={formData.originalPrice}
              onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
              placeholder="Leave empty for no discount"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Stock Type
              </label>
              <select
                value={formData.stockType}
                onChange={(e) => setFormData({ ...formData, stockType: e.target.value })}
                className="w-full bg-zzz-gray-800 border border-zzz-accent/30 rounded px-4 py-3 text-white"
              >
                <option value="unlimited">Unlimited</option>
                <option value="limited">Limited</option>
                <option value="digital">Digital</option>
              </select>
            </div>
            {formData.stockType === 'limited' && (
              <Input
                label="Stock Quantity"
                type="number"
                min="0"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              />
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Min Quantity"
              type="number"
              min="1"
              value={formData.minQuantity}
              onChange={(e) => setFormData({ ...formData, minQuantity: e.target.value })}
            />
            <Input
              label="Max Quantity"
              type="number"
              min="1"
              value={formData.maxQuantity}
              onChange={(e) => setFormData({ ...formData, maxQuantity: e.target.value })}
            />
          </div>

          <Input
            label="Image URL"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            placeholder="https://example.com/image.jpg"
          />

          <div className="flex space-x-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="w-5 h-5 rounded"
              />
              <span className="text-gray-300">Active</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                className="w-5 h-5 rounded"
              />
              <span className="text-gray-300">Featured</span>
            </label>
          </div>

          <div className="flex space-x-4 pt-4 border-t border-zzz-gray-700">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              loading={submitting}
            >
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
