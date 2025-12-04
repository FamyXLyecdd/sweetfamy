'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChevronRight, Search, Filter, Grid, List, ShoppingCart, Package } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  parent: { _id: string; name: string; slug: string } | null;
  icon: string;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: { _id: string; name: string; slug: string };
  stock: number;
  stockType: string;
  isFeatured: boolean;
}

export default function ShopPage() {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [categoryPath, setCategoryPath] = useState<Category[]>([]);

  const categorySlug = searchParams.get('category');

  useEffect(() => {
    setMounted(true);
    fetchCategories();
  }, []);

  useEffect(() => {
    if (categorySlug) {
      setSelectedCategory(categorySlug);
    }
    fetchProducts();
  }, [categorySlug, searchQuery]);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories?smm=false');
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/api/products?';
      if (categorySlug) url += `category=${categorySlug}&`;
      if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;

      const res = await fetch(url);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Build category tree
  const rootCategories = categories.filter(c => !c.parent);
  const getSubcategories = (parentId: string) => 
    categories.filter(c => c.parent?._id === parentId);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <h1 className="font-display text-4xl text-white mb-3">
            Browse <span className="text-[#e63946]">Shop</span>
          </h1>
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#757575]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
            {categorySlug && (
              <>
                <ChevronRight className="w-4 h-4" />
                <span className="text-[#e63946] capitalize">{categorySlug.replace(/-/g, ' ')}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Categories */}
          <aside className={`lg:w-64 flex-shrink-0 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="zzz-card p-5 hover-lift">
              <h3 className="font-display text-lg text-white mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-[#e63946]" />
                Categories
              </h3>
              
              <div className="space-y-1">
                <Link
                  href="/shop"
                  className={`block px-4 py-2.5 rounded-xl transition-all ${
                    !categorySlug
                      ? 'bg-[#e63946]/10 text-[#e63946] border border-[#e63946]/30'
                      : 'text-[#b0b0b0] hover:text-white hover:bg-[#2d2d2d]'
                  }`}
                >
                  All Products
                </Link>

                {rootCategories.map((category, index) => (
                  <div key={category._id} style={{ animationDelay: `${0.1 + index * 0.05}s` }}>
                    <Link
                      href={`/shop?category=${category.slug}`}
                      className={`block px-4 py-2.5 rounded-xl transition-all ${
                        categorySlug === category.slug
                          ? 'bg-[#e63946]/10 text-[#e63946] border border-[#e63946]/30'
                          : 'text-[#b0b0b0] hover:text-white hover:bg-[#2d2d2d]'
                      }`}
                    >
                      {category.name}
                    </Link>
                    
                    {/* Subcategories */}
                    <div className="ml-4 space-y-1 mt-1">
                      {getSubcategories(category._id).map(sub => (
                        <Link
                          key={sub._id}
                          href={`/shop?category=${sub.slug}`}
                          className={`block px-3 py-2 text-sm rounded-lg transition-all ${
                            categorySlug === sub.slug
                              ? 'bg-[#e63946]/10 text-[#e63946]'
                              : 'text-[#808080] hover:text-white hover:bg-[#2d2d2d]'
                          }`}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search and View Controls */}
            <div className={`flex flex-col sm:flex-row gap-4 mb-6 ${mounted ? 'animate-fade-in-right' : 'opacity-0'}`}>
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575] z-10" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="zzz-input w-full"
                  style={{ paddingLeft: '48px' }}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-xl transition-all hover-scale ${
                    viewMode === 'grid'
                      ? 'bg-[#e63946] text-white'
                      : 'bg-[#2d2d2d] border-2 border-[#404040] text-[#808080] hover:text-white hover:border-[#e63946]'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-xl transition-all hover-scale ${
                    viewMode === 'list'
                      ? 'bg-[#e63946] text-white'
                      : 'bg-[#2d2d2d] border-2 border-[#404040] text-[#808080] hover:text-white hover:border-[#e63946]'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Products */}
            {loading ? (
              <div className={`grid gap-5 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="zzz-card overflow-hidden">
                    <div className="skeleton aspect-video" />
                    <div className="p-5 space-y-3">
                      <div className="skeleton-text w-20" />
                      <div className="skeleton-text w-3/4" />
                      <div className="skeleton-text w-full" />
                      <div className="skeleton-text w-24" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className={`text-center py-20 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
                <Package className="w-20 h-20 text-[#404040] mx-auto mb-4" />
                <p className="text-[#808080] text-lg mb-2">No products found</p>
                <p className="text-[#606060] text-sm">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className={`grid gap-5 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {products.map((product, index) => (
                  <Link
                    key={product._id}
                    href={`/shop/product/${product.slug}`}
                    className={`${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${0.05 + index * 0.03}s` }}
                  >
                    <div className={`zzz-card overflow-hidden group hover-lift ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}>
                      {/* Image */}
                      <div className={`relative overflow-hidden ${
                        viewMode === 'list' ? 'w-40 flex-shrink-0' : 'aspect-video'
                      }`}>
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
                            <ShoppingCart className="w-12 h-12 text-[#404040]" />
                          </div>
                        )}
                        
                        {product.isFeatured && (
                          <span className="absolute top-3 left-3 px-3 py-1 bg-[#e63946] text-white text-xs font-bold rounded-lg">
                            Featured
                          </span>
                        )}
                        
                        {product.originalPrice && (
                          <span className="absolute top-3 right-3 px-3 py-1 bg-[#c8e600] text-black text-xs font-bold rounded-lg">
                            Sale
                          </span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-5 flex-1">
                        <p className="text-xs text-[#e63946] mb-1 font-bold uppercase tracking-wider">
                          {product.category?.name}
                        </p>
                        <h3 className="font-display text-lg text-white group-hover:text-[#e63946] transition-colors mb-2">
                          {product.name}
                        </h3>
                        {product.shortDescription && (
                          <p className="text-sm text-[#808080] mb-4 line-clamp-2">
                            {product.shortDescription}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xl text-[#c8e600]">
                              ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-[#808080] line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>
                          
                          {product.stockType === 'limited' && (
                            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                              product.stock > 0 
                                ? 'bg-green-500/10 text-green-400' 
                                : 'bg-red-500/10 text-red-400'
                            }`}>
                              {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
