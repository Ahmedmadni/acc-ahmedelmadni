import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { templateStoragePath } from "@/lib/templates/download-path";

/**
 * Public download for a published accounting template.
 * The template-files bucket stays private: only files linked from a published
 * template are handed out, through a short-lived signed link.
 */
export const Route = createFileRoute("/api/public/templates/$id/download")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const id = z.string().uuid().safeParse(params.id);
        if (!id.success) return new Response("Not found", { status: 404 });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: row, error } = await supabaseAdmin
          .from("accounting_templates")
          .select("file_url, is_published")
          .eq("id", id.data)
          .maybeSingle();
        if (error) {
          console.error("[template-download] lookup failed", error.message);
          return new Response("Download unavailable", { status: 502 });
        }
        if (!row || !row.is_published || !row.file_url) {
          return new Response("Not found", { status: 404 });
        }

        const noStore = { "Cache-Control": "no-store" };
        const path = templateStoragePath(row.file_url);
        if (!path) {
          // Externally hosted file: send the visitor to the saved link.
          return new Response(null, {
            status: 302,
            headers: { ...noStore, Location: row.file_url },
          });
        }

        const filename = path.replace(/^\d+_/, "");
        const { data: signed, error: signErr } = await supabaseAdmin.storage
          .from("template-files")
          .createSignedUrl(path, 60, { download: filename });
        if (signErr || !signed?.signedUrl) {
          console.error("[template-download] signing failed", signErr?.message);
          return new Response("File not found", { status: 404 });
        }
        return new Response(null, {
          status: 302,
          headers: { ...noStore, Location: signed.signedUrl },
        });
      },
    },
  },
});
