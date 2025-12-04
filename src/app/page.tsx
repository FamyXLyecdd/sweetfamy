'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  Eye,
  Zap,
  ShoppingBag,
  Wallet,
  TrendingUp,
  Crown,
  Sword,
  ChevronRight,
  Shield,
  Clock,
  Package
} from 'lucide-react';

export default function Home() {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const res = await fetch('/api/products?featured=true&limit=4');
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    {
      name: 'Games',
      slug: 'games',
      icon: Gamepad2,
      description: 'In-game currencies, items, and accounts for your favorite games',
      color: '#e63946',
      featured: true,
      subcategories: ['Roblox', 'MLBB', 'Wuthering Waves', 'Genshin Impact', '& More'],
      stats: '500+ Products',
      cta: 'Shop Games'
    },
    {
      name: 'Premiums',
      slug: 'premiums',
      icon: Crown,
      description: 'Premium accounts, license keys, and exclusive digital content',
      color: '#c8e600',
      featured: true,
      subcategories: ['Accounts', 'Code Keys', 'Premium Items', '& More'],
      stats: 'Best Sellers',
      cta: 'Buy Premiums'
    },
    {
      name: 'SMM Services',
      slug: 'smm',
      icon: TrendingUp,
      description: 'Grow your social media with followers, likes, views and more',
      color: '#ff6b35',
      featured: false,
      subcategories: ['TikTok', 'YouTube', 'Instagram', 'Facebook', '& More'],
      stats: 'Instant Start',
      cta: 'Boost Now'
    },
    {
      name: 'Boosting',
      slug: 'boosting',
      icon: Sword,
      description: 'Professional rank boosting services by verified players',
      color: '#9d4edd',
      featured: false,
      subcategories: ['Roblox', 'MLBB', 'MCGG', '& Other Requests'],
      stats: 'Pro Boosters',
      cta: 'Rank Up'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const heroVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          className="zzz-card p-8 mb-8 relative overflow-hidden group"
        >
          {/* Background Image Overlay - Desktop */}
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.25 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 pointer-events-none hidden md:block"
            style={{
              backgroundImage: 'url(/220240.gif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center right',
              backgroundRepeat: 'no-repeat',
              maskImage: 'radial-gradient(ellipse 80% 100% at 75% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 75% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 80%)',
            }}
          />
          {/* Background Image Overlay - Mobile (Full Cover) */}
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.2 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 pointer-events-none md:hidden"
            style={{
              backgroundImage: 'url(/220240.gif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.2) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.2) 100%)',
            }}
          />
          {/* Color Gradient Overlay */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
            <motion.div
              animate={{
                opacity: [0.3, 0.5, 0.3],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle at 70% 50%, #e63946 0%, transparent 60%)'
              }}
            />
          </div>

          <div className="relative z-10 max-w-xl">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="zzz-tag mb-4"
            >
              Welcome to
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-display text-5xl md:text-6xl text-white mb-4"
            >
              <span className="text-[#e63946]">Sweet</span>Famy
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[#b0b0b0] text-lg mb-6"
            >
              Your trusted digital marketplace. Deposit funds, browse products, and purchase instantly.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Link href="/shop">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="zzz-btn zzz-btn-primary"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Browse Shop
                </motion.button>
              </Link>
              {!session && (
                <Link href="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="zzz-btn zzz-btn-yellow"
                  >
                    <Zap className="w-5 h-5" />
                    Sign Up
                  </motion.button>
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
        >
          {[
            { icon: Zap, title: 'Instant Delivery', desc: 'Products delivered in minutes', color: '#e63946' },
            { icon: Shield, title: 'Secure & Safe', desc: 'Protected transactions', color: '#c8e600' },
            { icon: Clock, title: '24/7 Support', desc: 'Always here to help', color: '#ff6b35' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="zzz-card p-5 flex items-center gap-4 cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${feature.color}20`, border: `2px solid ${feature.color}` }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <div>
                <h3 className="text-white font-bold">{feature.title}</h3>
                <p className="text-[#808080] text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Categories Section */}
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-5"
          >
            <h2 className="zzz-title">CATEGORIES</h2>
            <Link href="/shop" className="zzz-btn zzz-btn-secondary text-sm py-2 px-4 hover-scale">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {categories.map((category) => (
              <Link key={category.slug} href={category.slug === 'smm' ? '/smm' : `/shop?category=${category.slug}`}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, borderColor: category.color }}
                  className={`zzz-card p-5 group h-full ${category.featured ? 'zzz-card-featured' : ''}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${category.color}20`, border: `2px solid ${category.color}` }}
                    >
                      <category.icon className="w-6 h-6" style={{ color: category.color }} />
                    </motion.div>
                    <div className="flex flex-col items-end gap-1">
                      {category.featured && (
                        <span className="zzz-tag text-xs">HOT</span>
                      )}
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${category.color}20`, color: category.color }}>
                        {category.stats}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-1 group-hover:text-[#e63946] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-[#808080] text-sm mb-3 line-clamp-2">{category.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {category.subcategories.map((sub) => (
                      <span key={sub} className="px-2 py-0.5 bg-[#1a1a1a] rounded text-[10px] text-[#b0b0b0]">
                        {sub}
                      </span>
                    ))}
                  </div>

                  <div
                    className="w-full py-2 rounded-lg text-center text-sm font-bold transition-all group-hover:brightness-110"
                    style={{ background: `${category.color}20`, color: category.color, border: `1px solid ${category.color}40` }}
                  >
                    {category.cta}
                    <ChevronRight className="w-4 h-4 inline-block ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Featured Products */}
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-5"
          >
            <h2 className="zzz-title">FEATURED <span className="text-[#e63946]">PRODUCTS</span></h2>
            <Link href="/shop" className="zzz-btn zzz-btn-secondary text-sm py-2 px-4 hover-scale">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="zzz-card overflow-hidden">
                  <div className="skeleton h-40" />
                  <div className="p-4">
                    <div className="skeleton skeleton-text w-20 mb-2" />
                    <div className="skeleton skeleton-title mb-3" />
                    <div className="skeleton skeleton-text w-16" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="zzz-card p-12 text-center"
            >
              <Package className="w-16 h-16 text-[#404040] mx-auto mb-4" />
              <p className="text-[#808080]">No featured products yet. Add products in the admin panel.</p>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {products.map((product) => (
                <Link key={product._id} href={`/shop/product/${product.slug}`}>
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="zzz-post-card group h-full"
                  >
                    <div className="relative bg-[#222] aspect-[4/3] overflow-hidden">
                      {product.image ? (
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.4 }}
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag className="w-12 h-12 text-[#404040]" />
                        </div>
                      )}

                      <div className="zzz-views">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{product.views || 0}</span>
                      </div>

                      {product.isFeatured && (
                        <span className="absolute top-2 right-2 zzz-tag text-xs">Featured</span>
                      )}
                    </div>

                    <div className="p-4">
                      <div className="text-[#e63946] text-xs font-bold mb-1">{product.category?.name || 'Uncategorized'}</div>
                      <h3 className="text-white font-bold group-hover:text-[#e63946] transition-colors mb-2 line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="text-[#c8e600] font-bold text-lg">${product.price?.toFixed(2)}</div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}
        </div>

        {/* Quick Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { href: '/wallet', icon: Wallet, title: 'Add Funds', desc: 'Deposit to your wallet', color: '#e63946' },
            { href: '/orders', icon: ShoppingBag, title: 'My Orders', desc: 'View order history', color: '#c8e600' },
            { href: '/smm', icon: TrendingUp, title: 'SMM Panel', desc: 'Social media services', color: '#ff6b35' },
          ].map((action, i) => (
            <Link key={i} href={action.href}>
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5 }}
                className="zzz-card p-6 group h-full"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: `${action.color}20`, border: `2px solid ${action.color}` }}
                  >
                    <action.icon className="w-7 h-7" style={{ color: action.color }} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg group-hover:text-[#e63946] transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-[#808080] text-sm">{action.desc}</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
