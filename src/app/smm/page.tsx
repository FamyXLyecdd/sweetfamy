'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, TrendingUp, Users, Heart, Eye, MessageCircle, ShoppingCart, Check, Zap, ChevronRight } from 'lucide-react';

interface SMMProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: { name: string };
  minQuantity: number;
  maxQuantity: number;
}

export default function SMMPanelPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState<SMMProduct[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Order form
  const [selectedProduct, setSelectedProduct] = useState<SMMProduct | null>(null);
  const [quantity, setQuantity] = useState('');
  const [link, setLink] = useState('');
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMounted(true);
    fetchData();
  }, [selectedCategory]);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch('/api/products?smm=true'),
        fetch('/api/categories?smm=true'),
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

  const handleOrder = async () => {
    if (!session) {
      router.push('/login');
      return;
    }

    if (!selectedProduct || !quantity || !link) {
      setError('Please fill in all fields');
      return;
    }

    const qty = parseInt(quantity);
    if (qty < selectedProduct.minQuantity || qty > selectedProduct.maxQuantity) {
      setError(`Quantity must be between ${selectedProduct.minQuantity} and ${selectedProduct.maxQuantity}`);
      return;
    }

    setError('');
    setOrdering(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [{
            productId: selectedProduct._id,
            quantity: qty,
          }],
          notes: `Link: ${link}`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create order');
      }

      setSuccess('Order placed successfully!');
      setSelectedProduct(null);
      setQuantity('');
      setLink('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setOrdering(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('follower')) return <Users className="w-5 h-5" />;
    if (n.includes('like')) return <Heart className="w-5 h-5" />;
    if (n.includes('view')) return <Eye className="w-5 h-5" />;
    if (n.includes('comment')) return <MessageCircle className="w-5 h-5" />;
    return <TrendingUp className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className={`flex items-center gap-2 text-sm text-[#808080] mb-6 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#e63946]">SMM Panel</span>
        </div>

        {/* Header */}
        <div className={`text-center mb-12 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#e63946] rounded-2xl border-3 border-[#e63946] mb-4 hover:scale-110 hover:rotate-6 transition-all duration-300">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-4xl text-white mb-4">
            SMM <span className="text-[#e63946]">Panel</span>
          </h1>
          <p className="text-[#808080] max-w-2xl mx-auto">
            Boost your social media presence with our premium SMM services. 
            Fast delivery, real engagement, and competitive prices.
          </p>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-[#c8e600]/10 border-2 border-[#c8e600]/30 rounded-2xl text-[#c8e600] text-center flex items-center justify-center gap-2 animate-fade-in">
            <Check className="w-5 h-5" />
            {success}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Services List */}
          <div className={`lg:w-2/3 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
            {/* Search */}
            <div className="mb-6 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#808080] z-10" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="zzz-input w-full"
                style={{ paddingLeft: '48px' }}
              />
            </div>

            {/* Category Tabs - ZZZ Style */}
            <div className="zzz-tabs mb-6 overflow-x-auto">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`zzz-tab whitespace-nowrap ${!selectedCategory ? 'zzz-tab-active' : ''}`}
              >
                All Services
              </button>
              {categories.map(cat => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`zzz-tab whitespace-nowrap ${selectedCategory === cat.slug ? 'zzz-tab-active' : ''}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Services Table */}
            <div className="zzz-card overflow-hidden">
              {loading ? (
                <div className="divide-y-2 divide-[#404040]">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="p-5 flex items-center gap-4">
                      <div className="skeleton w-12 h-12 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <div className="skeleton-text w-3/4" />
                        <div className="skeleton-text w-1/4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="p-12 text-center">
                  <ShoppingCart className="w-20 h-20 text-[#404040] mx-auto mb-4" />
                  <p className="text-[#808080] mb-2">No services found</p>
                  <p className="text-[#606060] text-sm">Try a different search term</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#1a1a1a] border-b-2 border-[#404040]">
                      <tr>
                        <th className="px-5 py-4 text-left text-sm text-[#808080] font-bold uppercase tracking-wider">Service</th>
                        <th className="px-5 py-4 text-left text-sm text-[#808080] font-bold uppercase tracking-wider">Price</th>
                        <th className="px-5 py-4 text-left text-sm text-[#808080] font-bold uppercase tracking-wider">Min/Max</th>
                        <th className="px-5 py-4 text-left text-sm text-[#808080] font-bold uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-[#404040]">
                      {filteredProducts.map((product, index) => (
                        <tr
                          key={product._id}
                          className={`hover:bg-[#2d2d2d]/50 transition-all duration-300 hover:translate-x-1 ${mounted ? 'animate-fade-in-left' : 'opacity-0'} ${
                            selectedProduct?._id === product._id ? 'bg-[#e63946]/5 border-l-3 border-l-[#e63946]' : ''
                          }`}
                          style={{ animationDelay: `${0.05 + index * 0.03}s` }}
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2.5 bg-[#1a1a1a] rounded-xl text-[#e63946] border-2 border-[#404040]">
                                {getCategoryIcon(product.name)}
                              </div>
                              <div>
                                <p className="text-white font-bold">{product.name}</p>
                                <p className="text-sm text-[#808080]">{product.category?.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="font-bold text-[#c8e600]">
                              ${product.price.toFixed(4)}
                            </span>
                            <span className="text-[#808080] text-sm"> / 1000</span>
                          </td>
                          <td className="px-5 py-4 text-[#b0b0b0]">
                            {product.minQuantity.toLocaleString()} - {product.maxQuantity.toLocaleString()}
                          </td>
                          <td className="px-5 py-4">
                            <button
                              onClick={() => setSelectedProduct(product)}
                              className={`px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover-scale ${
                                selectedProduct?._id === product._id
                                  ? 'bg-[#e63946] text-white'
                                  : 'bg-[#2d2d2d] border-2 border-[#404040] text-[#b0b0b0] hover:border-[#e63946] hover:text-white'
                              }`}
                            >
                              {selectedProduct?._id === product._id ? 'Selected' : 'Select'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Order Form */}
          <div className={`lg:w-1/3 ${mounted ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div className="zzz-card p-6 sticky top-24 hover-lift">
              <h3 className="font-display text-xl text-white mb-6">
                New <span className="text-[#e63946]">Order</span>
              </h3>

              {error && (
                <div className="mb-4 p-3 bg-[#e63946]/10 border-2 border-[#e63946]/30 text-[#e63946] text-sm rounded-xl animate-shake">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#808080] mb-2">Selected Service</label>
                  <div className={`p-4 bg-[#1a1a1a] rounded-xl border-2 transition-all duration-300 ${
                    selectedProduct ? 'border-[#e63946]' : 'border-[#404040]'
                  }`}>
                    {selectedProduct ? (
                      <div className="animate-fade-in">
                        <p className="text-white font-bold">{selectedProduct.name}</p>
                        <p className="text-sm text-[#c8e600]">${selectedProduct.price.toFixed(4)} / 1000</p>
                      </div>
                    ) : (
                      <p className="text-[#808080]">Select a service from the list</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white font-bold mb-2">Link</label>
                  <input
                    type="text"
                    placeholder="Enter your link"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    className="zzz-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white font-bold mb-2">Quantity</label>
                  <input
                    type="number"
                    placeholder={selectedProduct ? `Min: ${selectedProduct.minQuantity}` : 'Enter quantity'}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="zzz-input w-full"
                  />
                </div>

                {selectedProduct && quantity && (
                  <div className="p-4 bg-[#1a1a1a] rounded-xl border-2 border-[#404040] animate-fade-in">
                    <div className="flex justify-between mb-2">
                      <span className="text-[#808080]">Price per 1000:</span>
                      <span className="text-white">${selectedProduct.price.toFixed(4)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#808080]">Total:</span>
                      <span className="font-display text-2xl text-[#c8e600]">
                        ${((selectedProduct.price / 1000) * parseInt(quantity || '0')).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleOrder}
                  disabled={ordering || !selectedProduct || !quantity || !link}
                  className="zzz-btn zzz-btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {ordering ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                  ) : (
                    'Place Order'
                  )}
                </button>

                {!session && (
                  <p className="text-center text-sm text-[#808080]">
                    Please <Link href="/login" className="text-[#e63946] hover:underline font-bold">login</Link> to place an order
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
