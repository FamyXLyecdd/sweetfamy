'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, ChevronRight, FolderTree } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  parent: { _id: string; name: string } | null;
  order: number;
  isActive: boolean;
  isSMM: boolean;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '',
    parent: '',
    order: 0,
    isActive: true,
    isSMM: false,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories?includeInactive=true');
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        description: category.description || '',
        icon: category.icon || '',
        parent: category.parent?._id || '',
        order: category.order,
        isActive: category.isActive,
        isSMM: category.isSMM,
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        description: '',
        icon: '',
        parent: '',
        order: 0,
        isActive: true,
        isSMM: false,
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
      const url = editingCategory
        ? `/api/categories/${editingCategory._id}`
        : '/api/categories';
      
      const res = await fetch(url, {
        method: editingCategory ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          parent: formData.parent || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to save category');
      }

      setShowModal(false);
      fetchCategories();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete category');
      }

      fetchCategories();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Organize categories into tree structure
  const rootCategories = categories.filter(c => !c.parent);
  const getSubcategories = (parentId: string) => 
    categories.filter(c => c.parent?._id === parentId);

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
        <h1 className="font-cyber text-3xl text-white">CATEGORIES</h1>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-5 h-5 mr-2" />
          Add Category
        </Button>
      </div>

      <Card className="overflow-hidden">
        {categories.length === 0 ? (
          <div className="p-12 text-center">
            <FolderTree className="w-16 h-16 text-zzz-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No categories yet</p>
            <Button onClick={() => handleOpenModal()} className="mt-4">
              Create First Category
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-zzz-gray-700">
            {rootCategories.map(category => (
              <div key={category._id}>
                {/* Parent Category */}
                <div className="flex items-center justify-between p-4 hover:bg-zzz-gray-800/50">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-zzz-gray-800 rounded">
                      <FolderTree className="w-5 h-5 text-zzz-accent" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{category.name}</p>
                      <p className="text-sm text-gray-400">{category.slug}</p>
                    </div>
                    <div className="flex space-x-2">
                      {!category.isActive && <Badge variant="error">Inactive</Badge>}
                      {category.isSMM && <Badge variant="info">SMM</Badge>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleOpenModal(category)}
                      className="p-2 text-gray-400 hover:text-white"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(category._id)}
                      className="p-2 text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Subcategories */}
                {getSubcategories(category._id).map(sub => (
                  <div
                    key={sub._id}
                    className="flex items-center justify-between p-4 pl-12 bg-zzz-gray-800/30 hover:bg-zzz-gray-800/50"
                  >
                    <div className="flex items-center space-x-4">
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-white">{sub.name}</p>
                        <p className="text-sm text-gray-400">{sub.slug}</p>
                      </div>
                      <div className="flex space-x-2">
                        {!sub.isActive && <Badge variant="error">Inactive</Badge>}
                        {sub.isSMM && <Badge variant="info">SMM</Badge>}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenModal(sub)}
                        className="p-2 text-gray-400 hover:text-white"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(sub._id)}
                        className="p-2 text-gray-400 hover:text-red-400"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Category Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingCategory ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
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

          <Input
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <Input
            label="Icon (emoji or icon name)"
            value={formData.icon}
            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
            placeholder="🎮"
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Parent Category
            </label>
            <select
              value={formData.parent}
              onChange={(e) => setFormData({ ...formData, parent: e.target.value })}
              className="w-full bg-zzz-gray-800 border border-zzz-accent/30 rounded px-4 py-3 text-white"
            >
              <option value="">None (Root Category)</option>
              {rootCategories
                .filter(c => c._id !== editingCategory?._id)
                .map(c => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))
              }
            </select>
          </div>

          <Input
            label="Order"
            type="number"
            value={formData.order}
            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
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
                checked={formData.isSMM}
                onChange={(e) => setFormData({ ...formData, isSMM: e.target.checked })}
                className="w-5 h-5 rounded"
              />
              <span className="text-gray-300">SMM Panel</span>
            </label>
          </div>

          <div className="flex space-x-4">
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
              {editingCategory ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
