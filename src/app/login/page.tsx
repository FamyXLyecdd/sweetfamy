'use client';

import { useState, useEffect } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push('/');
        router.refresh();
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#e63946]/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-[#c8e600]/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className={`text-center mb-8 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#e63946] rounded-2xl border-3 border-[#e63946] mb-4 hover:scale-110 hover:rotate-6 transition-all duration-300 cursor-pointer">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-4xl text-white mb-2">
            Welcome <span className="text-[#e63946]">Back</span>
          </h1>
          <p className="text-[#757575]">
            Sign in to continue to your account
          </p>
        </div>

        {/* Login Form */}
        <div className={`zzz-card p-8 hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {error && (
            <div className="mb-6 p-4 bg-[#FF4757]/10 border-2 border-[#FF4757]/30 rounded-xl text-[#FF4757] text-sm animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className={`${mounted ? 'animate-fade-in-left stagger-1' : 'opacity-0'}`}>
              <label className="block text-white font-bold text-sm mb-2">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575] group-focus-within:text-[#e63946] transition-colors" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="zzz-input w-full pl-12"
                />
              </div>
            </div>

            <div className={`${mounted ? 'animate-fade-in-left stagger-2' : 'opacity-0'}`}>
              <label className="block text-white font-bold text-sm mb-2">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#757575] group-focus-within:text-[#e63946] transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="zzz-input w-full pl-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#757575] hover:text-white transition-colors hover:scale-110"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`zzz-btn zzz-btn-primary w-full flex items-center justify-center gap-2 group ${mounted ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#0D0D0D]/30 border-t-[#0D0D0D] rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className={`mt-6 text-center ${mounted ? 'animate-fade-in stagger-4' : 'opacity-0'}`}>
            <p className="text-[#808080]">
              Don't have an account?{' '}
              <Link href="/register" className="text-[#e63946] hover:text-[#c8e600] font-bold transition-colors">
                Create one
              </Link>
            </p>
          </div>
        </div>

        {/* Status indicator */}
        <div className={`mt-6 flex items-center justify-center gap-2 ${mounted ? 'animate-fade-in stagger-5' : 'opacity-0'}`}>
          <span className="w-2 h-2 bg-[#00C853] rounded-full animate-pulse" />
          <span className="text-[#757575] text-sm">Secure Connection</span>
        </div>
      </div>
    </div>
  );
}
