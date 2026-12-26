import type { SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, siteConfig } from '../config/site';

let clientPromise: Promise<SupabaseClient | null> | null = null;

/**
 * Dynamically loads and lazily initializes @supabase/supabase-js only when
 * environment variables are configured. Keeps initial mobile bundle lightweight.
 */
export function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured) {
    return Promise.resolve(null);
  }

  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(siteConfig.supabaseUrl, siteConfig.supabaseAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }),
    );
  }

  return clientPromise;
}
