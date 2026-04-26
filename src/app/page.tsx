import { createClient } from "@/lib/supabase/server";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";

export default async function Home() {
  const supabase = await createClient();

  // Fetch featured post
  const { data: featuredPost } = await supabase
    .from("posts")
    .select(`
      *,
      category:categories(name, slug),
      author:profiles(full_name, avatar_url)
    `)
    .eq("status", "published")
    .eq("is_featured", true)
    .order("published_at", { ascending: false })
    .limit(1)
    .single();

  // Fetch latest posts (excluding featured if it exists)
  let query = supabase
    .from("posts")
    .select(`
      *,
      category:categories(name, slug),
      author:profiles(full_name, avatar_url)
    `)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(6);
    
  if (featuredPost) {
    query = query.neq("id", featuredPost.id);
  }

  const { data: latestPosts } = await query;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {featuredPost && (
        <div className="mb-16">
          <PostCard post={featuredPost as any} featured={true} />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <h2 className="font-serif text-3xl font-bold tracking-tight mb-8 pb-4 border-b">Latest Stories</h2>
          
          {latestPosts && latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post as any} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-lg py-12 text-center border rounded-xl border-dashed">
              No posts published yet.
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
