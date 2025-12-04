'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { 
  ChevronRight, 
  ShoppingCart, 
  Minus, 
  Plus, 
  AlertCircle, 
  Check, 
  Star, 
  Package,
  X 
} from 'lucide-react';

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: { _id: string; name: string; slug: string };
  stock: number;
  stockType: string;
  minQuantity: number;
  maxQuantity: number;
  isFeatured: boolean;
}

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [purchasing, setPurchasing] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchProduct();
  }, [params.slug]);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products?search=${params.slug}`);
      const data = await res.json();
      const found = data.products?.find((p: Product) => p.slug === params.slug);
      if (found) {
        setProduct(found);
        setQuantity(found.minQuantity || 1);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (delta: number) => {
    if (!product) return;
    const newQuantity = quantity + delta;
    if (newQuantity >= product.minQuantity && newQuantity <= product.maxQuantity) {
      if (product.stockType === 'limited' && newQuantity > product.stock) return;
      setQuantity(newQuantity);
    }
  };

  const handlePurchase = async () => {
    if (!session) {
      router.push('/login');
      return;
    }

    if (!product) return;

    setError('');
    setPurchasing(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [{ productId: product._id, quantity }],
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create order');
      }

      setSuccess(true);
      setShowConfirmModal(false);
      
      // Redirect to orders page after 2 seconds
      setTimeout(() => {
        router.push('/orders');
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="skeleton aspect-square rounded-2xl" />
            <div className="space-y-6">
              <div className="skeleton-text w-24" />
              <div className="skeleton-text w-3/4 h-12" />
              <div className="skeleton-text w-32 h-10" />
              <div className="skeleton h-48 rounded-xl" />
              <div className="skeleton-text w-full h-16" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <Package className="w-20 h-20 text-[#404040] mx-auto mb-4" />
          <h2 className="font-display text-2xl text-white mb-4">Product Not Found</h2>
          <Link href="/shop" className="zzz-btn zzz-btn-primary">
            Return to Shop
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = product.price * quantity;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.price / product.originalPrice!) * 100)
    : 0;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className={`flex items-center gap-2 text-sm text-[#808080] mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          {product.category && (
            <>
              <ChevronRight className="w-4 h-4" />
              <Link 
                href={`/shop?category=${product.category.slug}`}
                className="hover:text-white transition-colors"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#e63946]">{product.name}</span>
        </div>

        {success && (
          <div className="mb-8 p-4 bg-green-500/20 border-2 border-green-500/50 rounded-xl flex items-center gap-3 animate-fade-in-down">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Check className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-green-400 font-bold">Order placed successfully!</p>
              <p className="text-sm text-green-400/70">Redirecting to your orders...</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className={`zzz-card overflow-hidden hover-lift ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="aspect-square relative">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
                  <Package className="w-24 h-24 text-[#404040]" />
                </div>
              )}
              
              {product.isFeatured && (
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-[#e63946] rounded-lg font-bold text-sm text-white">
                  <Star className="w-4 h-4" />
                  Featured
                </div>
              )}
              
              {hasDiscount && (
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#c8e600] rounded-lg font-bold text-sm text-black">
                  -{discountPercent}% OFF
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className={`space-y-6 ${mounted ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div>
              {product.category && (
                <Link 
                  href={`/shop?category=${product.category.slug}`}
                  className="text-[#e63946] text-sm font-bold hover:text-[#ff4d5a] transition-colors"
                >
                  {product.category.name}
                </Link>
              )}
              <h1 className="font-display text-4xl text-white mt-2">{product.name}</h1>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl text-[#c8e600]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-[#808080] line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            {product.stockType === 'limited' && (
              <div>
                <span 
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-sm ${
                    product.stock > 0 
                      ? 'bg-green-500/10 text-green-400' 
                      : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {product.stock > 0 ? (
                    <>
                      <Check className="w-4 h-4" />
                      {product.stock} in stock
                    </>
                  ) : (
                    <>
                      <X className="w-4 h-4" />
                      Out of stock
                    </>
                  )}
                </span>
              </div>
            )}

            {/* Description */}
            <div className="zzz-card p-5">
              <div 
                className="prose prose-invert max-w-none text-[#b0b0b0]"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-[#808080] font-medium">Quantity:</span>
              <div className="flex items-center bg-[#1a1a1a] rounded-xl border-2 border-[#404040]">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= product.minQuantity}
                  className="p-3 text-[#808080] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 font-bold text-white">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={
                    quantity >= product.maxQuantity ||
                    (product.stockType === 'limited' && quantity >= product.stock)
                  }
                  className="p-3 text-[#808080] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-sm text-[#606060]">
                (Min: {product.minQuantity}, Max: {Math.min(product.maxQuantity, product.stockType === 'limited' ? product.stock : Infinity)})
              </span>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between p-4 bg-[#1a1a1a] border-2 border-[#e63946]/30 rounded-xl">
              <span className="text-[#808080] font-medium">Total:</span>
              <span className="font-display text-2xl text-[#c8e600]">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            {/* Purchase Button */}
            <button
              onClick={() => setShowConfirmModal(true)}
              disabled={product.stockType === 'limited' && product.stock === 0}
              className="w-full zzz-btn zzz-btn-primary flex items-center justify-center gap-2 text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
              Purchase Now
            </button>

            {!session && (
              <p className="text-center text-sm text-[#808080]">
                Please <Link href="/login" className="text-[#e63946] hover:text-[#ff4d5a] font-bold transition-colors">login</Link> to make a purchase
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setShowConfirmModal(false)}
        >
          <div 
            className="zzz-card w-full max-w-md animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b-2 border-[#404040] flex items-center justify-between">
              <h2 className="font-display text-xl text-white">Confirm Purchase</h2>
              <button 
                onClick={() => setShowConfirmModal(false)}
                className="p-2 hover:bg-[#2d2d2d] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#808080]" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              {error && (
                <div className="p-4 bg-red-500/20 border-2 border-red-500/30 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-400">{error}</span>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-[#404040]">
                  <span className="text-[#808080]">Product</span>
                  <span className="text-white font-medium">{product.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#404040]">
                  <span className="text-[#808080]">Quantity</span>
                  <span className="text-white">{quantity}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#404040]">
                  <span className="text-[#808080]">Price per unit</span>
                  <span className="text-white">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-[#808080] font-bold">Total</span>
                  <span className="font-display text-2xl text-[#c8e600]">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {session && (
                <div className="p-4 bg-[#1a1a1a] rounded-xl border-2 border-[#404040]">
                  <p className="text-sm text-[#808080]">
                    Your balance: <span className="text-[#c8e600] font-bold">${(session.user as any).balance?.toFixed(2) || '0.00'}</span>
                  </p>
                  {((session.user as any).balance || 0) < totalPrice && (
                    <p className="text-sm text-red-400 mt-2">
                      Insufficient balance. <Link href="/wallet" className="text-[#e63946] hover:underline font-bold">Add funds</Link>
                    </p>
                  )}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 zzz-btn zzz-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePurchase}
                  disabled={purchasing || !session || ((session.user as any).balance || 0) < totalPrice}
                  className="flex-1 zzz-btn zzz-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {purchasing ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    'Confirm Purchase'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
