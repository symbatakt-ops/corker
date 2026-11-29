import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const appEnv = loadEnv(mode, process.cwd(), "");
  const workspaceEnv = process.env.VERCEL ? {} : loadEnv(mode, "/vercel/share/v0-project", "");
  const env = { ...workspaceEnv, ...appEnv, ...process.env };

  return {
    plugins: [react()],
    base: "./",
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || ""),
      "import.meta.env.VITE_SUPABASE_ANON_KEY": JSON.stringify(env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || ""),
      "import.meta.env.VITE_SUPABASE_REDIRECT_URL": JSON.stringify(env.VITE_SUPABASE_REDIRECT_URL || env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || ""),
    },
  };
});
