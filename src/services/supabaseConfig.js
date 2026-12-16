/**
 * Supabase Client Configuration Stub (Stage 2 Integration)
 *
 * Notice: No secret keys are stored here. When integrating Supabase,
 * install `@supabase/supabase-js` and initialize the client using
 * public VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.
 */

export const SUPABASE_CONFIG = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  storageBucket: import.meta.env.VITE_SUPABASE_STORAGE_BUCKET || 'product-images',
  isConfigured: Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ),
};

// Placeholder client reference for future Supabase integration:
// import { createClient } from '@supabase/supabase-js';
// export const supabase = SUPABASE_CONFIG.isConfigured
//   ? createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey)
//   : null;
export const supabase = null;
