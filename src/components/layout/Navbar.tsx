'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Wallet, 
  ShoppingBag, 
  LogOut, 
  LayoutDashboard,
  ChevronDown,
  Zap,
  User
} from 'lucide-react';

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Helper to check if a nav item is active
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isProfileOpen && !(e.target as HTMLElement).closest('.profile-dropdown')) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isProfileOpen]);

  return (
    <nav className={`sticky top-0 z-50 bg-[#141414]/98 backdrop-blur-xl border-b-3 border-[#404040] ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#e63946] rounded-xl flex items-center justify-center border-2 border-[#e63946] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-2xl tracking-tight">
              <span className="text-[#e63946]">Sweet</span><span className="text-white">Famy</span>
              <span className="text-[#e63946]">.TECH</span>
            </span>
          </Link>

          {/* Desktop Navigation - ZZZ Tab Style */}
          <div className="hidden md:flex items-center">
            <div className="zzz-tabs">
              <Link href="/" className={`zzz-tab ${isActive('/') ? 'zzz-tab-active' : ''}`}>Home</Link>
              <Link href="/shop" className={`zzz-tab ${isActive('/shop') ? 'zzz-tab-active' : ''}`}>Shop</Link>
              <Link href="/smm" className={`zzz-tab ${isActive('/smm') ? 'zzz-tab-active' : ''}`}>SMM Panel</Link>
            </div>
          </div>

          {/* Desktop Auth/Profile */}
          <div className="hidden md:flex items-center gap-3">
            {status === 'loading' ? (
              <div className="w-8 h-8 bg-[#2d2d2d] rounded-lg animate-pulse" />
            ) : session ? (
              <>
                {/* Balance Display */}
                <Link 
                  href="/wallet"
                  className="flex items-center gap-2 px-4 py-2 bg-[#2d2d2d] border-2 border-[#404040] rounded-xl hover:border-[#c8e600] hover:scale-105 transition-all duration-300 group"
                >
                  <Wallet className="w-4 h-4 text-[#c8e600] group-hover:animate-bounce" />
                  <span className="font-bold text-[#c8e600]">
                    ${(session.user as any).balance?.toFixed(2) || '0.00'}
                  </span>
                </Link>

                {/* Profile Dropdown */}
                <div className="relative profile-dropdown">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsProfileOpen(!isProfileOpen);
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#2d2d2d] transition-colors"
                  >
                    <div className="w-8 h-8 bg-[#e63946] rounded-lg flex items-center justify-center border-2 border-[#e63946] hover:scale-105 transition-transform">
                      <span className="text-sm font-bold text-white">
                        {session.user.name?.[0]?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-[#808080] transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-[#2d2d2d] border-3 border-[#404040] rounded-2xl shadow-2xl overflow-hidden animate-dropdown">
                      <div className="p-4 border-b-2 border-[#404040]">
                        <p className="text-xs text-[#808080] uppercase tracking-wider">Logged in as</p>
                        <p className="text-white font-bold truncate mt-1">{session.user.email}</p>
                      </div>
                      
                      <div className="py-2">
                        {[
                          { href: '/orders', icon: ShoppingBag, label: 'My Orders' },
                          { href: '/wallet', icon: Wallet, label: 'Wallet' },
                          { href: '/profile', icon: User, label: 'Profile' },
                        ].map((item, index) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-2.5 text-[#b0b0b0] hover:bg-[#404040] hover:text-white hover:pl-6 transition-all duration-200"
                            onClick={() => setIsProfileOpen(false)}
                            style={{ animationDelay: `${index * 0.05}s` }}
                          >
                            <item.icon className="w-4 h-4" />
                            <span>{item.label}</span>
                          </Link>
                        ))}
                        
                        {(session.user as any).role === 'admin' && (
                          <Link
                            href="/admin"
                            className="flex items-center gap-3 px-4 py-2.5 text-[#e63946] hover:bg-[#404040] hover:pl-6 transition-all duration-200"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            <span>Admin Panel</span>
                          </Link>
                        )}
                      </div>

                      <div className="border-t-2 border-[#404040] py-2">
                        <button
                          onClick={() => {
                            setIsProfileOpen(false);
                            signOut();
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 w-full text-[#e63946] hover:bg-[#404040] hover:pl-6 transition-all duration-200"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-[#b0b0b0] hover:text-white transition-colors font-medium hover:scale-105"
                >
                  Login
                </Link>
                <Link href="/register" className="zzz-btn zzz-btn-primary text-sm py-2.5 hover-scale">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#b0b0b0] hover:text-white hover:bg-[#2d2d2d] rounded-lg transition-all duration-300 hover:scale-110"
          >
            <div className={`transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="bg-[#2d2d2d] border-t-2 border-[#404040]">
          <div className="px-4 py-4 space-y-2">
            {[
              { href: '/', label: 'Home' },
              { href: '/shop', label: 'Shop' },
              { href: '/smm', label: 'SMM Panel' },
            ].map((item, index) => (
              <Link 
                key={item.href}
                href={item.href} 
                className={`block py-2.5 px-4 rounded-lg transition-all hover:pl-6 ${
                  isActive(item.href) 
                    ? 'bg-[#e63946] text-white' 
                    : 'text-[#b0b0b0] hover:text-white hover:bg-[#404040]'
                } ${isMenuOpen ? 'animate-fade-in-left' : ''}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {item.label}
              </Link>
            ))}

            {session ? (
              <>
                <div className="pt-4 border-t-2 border-[#404040]">
                  <Link
                    href="/wallet"
                    className="flex items-center gap-2 py-2.5 px-4 text-[#c8e600] hover:bg-[#404040] rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Wallet className="w-4 h-4" />
                    <span className="font-bold">${(session.user as any).balance?.toFixed(2) || '0.00'}</span>
                  </Link>
                </div>
                <Link
                  href="/orders"
                  className="block py-2.5 px-4 text-[#b0b0b0] hover:text-white hover:bg-[#404040] rounded-lg transition-all hover:pl-6"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Orders
                </Link>
                {(session.user as any).role === 'admin' && (
                  <Link
                    href="/admin"
                    className="block py-2.5 px-4 text-[#e63946] hover:bg-[#404040] rounded-lg transition-all hover:pl-6"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    signOut();
                  }}
                  className="block w-full text-left py-2.5 px-4 text-[#e63946] hover:bg-[#404040] rounded-lg transition-all hover:pl-6"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="pt-4 border-t-2 border-[#404040] space-y-2">
                <Link
                  href="/login"
                  className="block text-center py-2.5 text-[#b0b0b0] hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="block zzz-btn zzz-btn-primary text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
