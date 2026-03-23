// src/vite-env.d.ts
/// <reference types="vite/client" />

// Extend the ImportMetaEnv interface to include your custom environment variables
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
  // Add any other custom VITE_ prefixed environment variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}