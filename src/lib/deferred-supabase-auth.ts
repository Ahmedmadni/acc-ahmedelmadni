import { createMiddleware } from "@tanstack/react-start";

// Equivalent to the generated Supabase auth attacher, but load its client only
// when a server function is invoked. The generated integration stays untouched.
export const attachDeferredSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },
);
