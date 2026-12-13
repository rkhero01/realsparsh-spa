import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Info, Loader2, Lock } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { SeoHead } from '@/components/SeoHead';
import { useAuth } from '@/hooks/useAuth';

export function AdminLoginPage() {
  const { signIn, signInLocalPreview, isSupabaseLive } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (isSupabaseLive) {
        await signIn(email, password);
      } else {
        await signInLocalPreview(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#211B19] text-[#EDE4D8] flex flex-col items-center justify-center px-5 py-12">
      <SeoHead
        title="Admin Sign In | RealSparsh Spa"
        description="Authorized management access for RealSparsh Spa."
        path="/admin"
        noIndex
      />

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <BrandLogo variant="white" />
          </Link>
        </div>

        <div className="bg-[#FAF7F2] text-[#211B19] border border-[#B18A59]/35 p-8 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-2.5 text-[#B18A59] mb-2">
            <Lock className="w-4 h-4" />
            <span className="font-display text-[10px] uppercase tracking-[0.26em]">
              Private Admin Area
            </span>
          </div>
          <h1 className="font-editorial text-3xl font-medium text-[#211B19]">
            Management Sign In
          </h1>
          <p className="mt-2 text-xs text-[#6E6358] leading-relaxed">
            Authorized RealSparsh Spa personnel only. Manage appointments, draft services, pricing,
            packages, gallery, and booking rules.
          </p>

          {!isSupabaseLive && (
            <div className="mt-5 p-3.5 bg-[#EDE4D8]/70 border border-[#B18A59]/40 text-xs text-[#5E544B] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#936F42] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#211B19]">Local Preview Mode:</strong> Supabase
                environment credentials are not connected yet. Sign in with any valid email and a
                passphrase (6+ characters) to test admin workflows locally. Configure{' '}
                <code>VITE_SUPABASE_URL</code> &amp; <code>VITE_SUPABASE_ANON_KEY</code> for live
                Supabase Authentication.
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manager@realsparshspa.in"
                className="w-full px-3.5 py-2.5 border border-[#D8CBB9] bg-white text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 border border-[#D8CBB9] bg-white text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-luxury-primary w-full mt-2 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-[#EDE4D8]/75 hover:text-[#C9A676] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
