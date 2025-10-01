import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (supabaseInstance) {
    return supabaseInstance;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
  }

  supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  return supabaseInstance;
}

function createSafeDummyClient(): SupabaseClient {
  return {
    from: () => {
      throw new Error('Supabase client accessed during build time. This should only be called at runtime.');
    }
  } as unknown as SupabaseClient;
}

export const supabase = typeof window !== 'undefined' || process.env.NODE_ENV === 'production'
  ? getSupabaseClient()
  : createSafeDummyClient();

export type LeadRequest = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  is_b2b: boolean;
  company?: string;
  vat_id?: string;
  team_size?: string;
  ip_address?: string;
  status: 'new' | 'contacted' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
};
