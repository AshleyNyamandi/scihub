import { createClient } from '@supabase/supabase-js';
import ws from "ws";
import { SUPABASE_URL, SUPABASE_SECRET_KEY } from './env.js';

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  throw new Error(
    'Missing SUPABASE_URL or SUPABASE_SECRET_KEY in environment variables'
  );
}

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_SECRET_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    realtime: {
      transport: ws as any,
    },
  }
);