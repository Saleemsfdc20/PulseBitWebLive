import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: category } = await supabase
    .from("categories")
    .select("name")
    .eq("slug", slug)
    .single();

  if (!category) return { title: "Category Not Found" };
  
  return {
    title: `${category.name} | PulseBit`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: category } = await supabase
    .from("categories")
    .select("id, name")
    .eq("slug", slug)
    .single();

  if (!category) {
    notFound();
  }

  const { data: posts } = await supabase
    .from("posts")
    .select(`
      *,
      category:categories(name, slug),
      author:profiles(full_name, avatar_url)
    `)
    .eq("category_id", category.id)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-12 border-b pb-8 text-center md:text-left">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
          {category.name}
        </h1>
        <p className="text-xl text-muted-foreground">
          Explore the latest editorial pieces in {category.name}.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          {posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post as any} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-lg py-12 text-center border rounded-xl border-dashed">
              No posts found in this category.
            </p>
          )}
        </div>
        
        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
