// src/utils/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

// Retrieve the environment variables (Vite-specific prefix)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Ensure the environment variables are loaded
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase environment variables are not set!');
  // You might want to throw an error or handle this more gracefully
}

// Create and export the Supabase client instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey);