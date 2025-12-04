'use client';

import Link from 'next/link';
import { MessageCircle, Mail, Zap, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="bg-[#141414] border-t-3 border-[#404040] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#e63946]/5 rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#c8e600]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className={`col-span-1 md:col-span-2 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 bg-[#e63946] rounded-xl flex items-center justify-center border-2 border-[#e63946] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-2xl tracking-tight">
                <span className="text-[#e63946]">Sweet</span><span className="text-white">Famy</span>
              </span>
            </Link>
            <p className="text-[#808080] mb-6 max-w-md text-sm leading-relaxed">
              Premium digital marketplace. Fast delivery, secure transactions, 
              and 24/7 support for all your digital needs.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://discord.gg/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Discord invite"
                title="Discord"
                className="flex items-center gap-2 px-3 py-2 bg-[#2d2d2d] border-2 border-[#404040] hover:border-[#e63946] rounded-lg text-[#808080] hover:text-[#e63946] transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden md:inline text-sm">Discord</span>
              </a>

              <a
                href="mailto:bitterfamy@gmail.com"
                aria-label="Email sweetfamy"
                title="Email"
                className="flex items-center gap-2 px-3 py-2 bg-[#2d2d2d] border-2 border-[#404040] hover:border-[#e63946] rounded-lg text-[#808080] hover:text-[#e63946] transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                <span className="hidden md:inline text-sm">Email</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={`${mounted ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
            <h3 className="font-display text-[#e63946] text-lg tracking-wide mb-4">NAVIGATION</h3>
            <ul className="space-y-3">
              {[
                { href: '/shop', label: 'Shop' },
                { href: '/smm', label: 'SMM Panel' },
                { href: '/wallet', label: 'Add Funds' },
                { href: '/orders', label: 'My Orders' },
              ].map((link, index) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="flex items-center text-[#b0b0b0] hover:text-white transition-all duration-300 text-sm group hover:translate-x-1"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 text-[#e63946] opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className={`${mounted ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}>
            <h3 className="font-display text-[#e63946] text-lg tracking-wide mb-4">SUPPORT</h3>
            <ul className="space-y-3">
              {[
                { href: '/faq', label: 'FAQ' },
                { href: '/terms', label: 'Terms of Service' },
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link, index) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="flex items-center text-[#b0b0b0] hover:text-white transition-all duration-300 text-sm group hover:translate-x-1"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 text-[#e63946] opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t-2 border-[#404040] ${mounted ? 'animate-fade-in stagger-4' : 'opacity-0'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <p className="text-[#808080] text-sm">
                © {new Date().getFullYear()} SweetFamy — All rights reserved
              </p>
              <nav aria-label="footer-links" className="hidden sm:flex items-center gap-3">
                <Link href="/privacy" className="text-[#b0b0b0] hover:text-white text-sm">Privacy</Link>
                <span className="text-[#404040]">•</span>
                <Link href="/terms" className="text-[#b0b0b0] hover:text-white text-sm">Terms</Link>
                <span className="text-[#404040]">•</span>
                <Link href="/faq" className="text-[#b0b0b0] hover:text-white text-sm">FAQ</Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#c8e600] rounded-full animate-pulse" aria-hidden="true" />
                <span className="sr-only">System status:</span>
                <p className="text-[#808080] text-sm">System Operational</p>
              </div>

              <Link href="#top" className="text-sm text-[#b0b0b0] hover:text-white">Back to top</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
