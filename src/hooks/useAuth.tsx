import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { AdminUser } from '@/types';

const LOCAL_SESSION_KEY = 'rs_spa_local_admin_session';

interface AuthContextValue {
  admin: AdminUser | null;
  loading: boolean;
  isSupabaseLive: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signInLocalPreview: (email: string, passphrase: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  const verifySupabaseAdmin = useCallback(async (userId: string) => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('admin_profiles')
      .select('id, email, full_name, role, is_active')
      .eq('id', userId)
      .eq('is_active', true)
      .maybeSingle();

    if (error || !data) return null;
    return {
      ...data,
      mode: 'supabase' as const,
    } as AdminUser;
  }, []);

  useEffect(() => {
    let active = true;

    async function init() {
      if (supabase) {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user && active) {
          const verified = await verifySupabaseAdmin(session.user.id);
          if (verified) {
            setAdmin(verified);
          } else {
            await supabase.auth.signOut();
            setAdmin(null);
          }
        }
        if (active) setLoading(false);
        return;
      }

      // Local Preview session restoration (only when Supabase is not configured)
      try {
        const raw = window.sessionStorage.getItem(LOCAL_SESSION_KEY);
        if (raw && active) {
          setAdmin(JSON.parse(raw) as AdminUser);
        }
      } catch {
        // Ignore
      }
      if (active) setLoading(false);
    }

    init();

    if (supabase) {
      const client = supabase;
      const {
        data: { subscription },
      } = client.auth.onAuthStateChange(async (_event, session) => {
        if (!session?.user) {
          setAdmin(null);
          return;
        }
        const verified = await verifySupabaseAdmin(session.user.id);
        if (verified) {
          setAdmin(verified);
        } else {
          await client.auth.signOut();
          setAdmin(null);
        }
      });
      return () => {
        active = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      active = false;
    };
  }, [verifySupabaseAdmin]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (!supabase) {
        throw new Error(
          'Supabase authentication is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.'
        );
      }
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error || !data.user) {
        throw new Error(error?.message || 'Invalid email or password.');
      }
      const verified = await verifySupabaseAdmin(data.user.id);
      if (!verified) {
        await supabase.auth.signOut();
        throw new Error(
          'This account is not authorized to access the RealSparsh Spa Admin Dashboard.'
        );
      }
      setAdmin(verified);
    },
    [verifySupabaseAdmin]
  );

  const signInLocalPreview = useCallback(async (email: string, passphrase: string) => {
    if (isSupabaseConfigured) {
      throw new Error('Local preview sign-in is disabled when Supabase is configured.');
    }
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      throw new Error('Please enter a valid admin email address.');
    }
    if (passphrase.trim().length < 6) {
      throw new Error('Please enter a preview passphrase (at least 6 characters).');
    }
    const previewAdmin: AdminUser = {
      id: 'local-preview-admin',
      email: cleanEmail,
      full_name: 'Spa Manager (Local Preview)',
      role: 'owner',
      is_active: true,
      mode: 'local-preview',
    };
    window.sessionStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(previewAdmin));
    setAdmin(previewAdmin);
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      window.sessionStorage.removeItem(LOCAL_SESSION_KEY);
    }
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        isSupabaseLive: isSupabaseConfigured,
        signIn,
        signInLocalPreview,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
