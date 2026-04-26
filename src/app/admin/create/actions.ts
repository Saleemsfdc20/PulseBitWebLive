"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const body = formData.get("body") as string;
  const category_id = formData.get("category_id") as string;
  const status = formData.get("status") as string;
  const hero_image_url = formData.get("hero_image_url") as string;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Get user profile id
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .single();

  const author_id = profile?.id || null;

  const { error } = await supabase.from("posts").insert({
    title,
    slug,
    excerpt,
    body,
    category_id: category_id || null,
    status,
    author_id,
    hero_image_url,
    seo_title: title,
    seo_description: excerpt,
    published_at: status === "published" ? new Date().toISOString() : null,
  });

  if (error) {
    console.error("Error creating post:", error);
    throw new Error(error.message);
  }

  revalidatePath("/", "layout");
  redirect("/admin");
}
