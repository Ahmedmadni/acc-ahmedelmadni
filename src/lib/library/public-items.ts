import { useEffect, useState } from "react";
import { supabasePublic } from "@/integrations/supabase/public-client";

export type PublicLibraryItem = {
  id: string;
  type: string;
  title_ar: string;
  title_en: string | null;
  description_ar: string | null;
  description_en: string | null;
  category_slug: string;
  url: string | null;
  author: string | null;
  provider: string | null;
  level: string | null;
  duration_hours: number | null;
  is_free: boolean;
  price: number | null;
  tags: string[] | null;
  sort_order: number;
};

/** Published library_items of one type, managed from /admin/library.
 *  Returns null while loading or when the table has no published rows,
 *  so callers keep their built-in fallback list. */
export function usePublicLibraryItems(type: "course" | "book" | "service") {
  const [items, setItems] = useState<PublicLibraryItem[] | null>(null);
  useEffect(() => {
    let alive = true;
    supabasePublic
      .from("library_items")
      .select(
        "id,type,title_ar,title_en,description_ar,description_en,category_slug,url,author,provider,level,duration_hours,is_free,price,tags,sort_order",
      )
      .filter("type", "eq", type)
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .then(({ data, error }) => {
        if (!alive || error || !data || data.length === 0) return;
        setItems(data as PublicLibraryItem[]);
      });
    return () => {
      alive = false;
    };
  }, [type]);
  return items;
}
