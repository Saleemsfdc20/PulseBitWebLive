import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Sidebar() {
  const supabase = await createClient();
  
  // Fetch popular or trending posts. For this demo, just random published posts.
  const { data: trendingPosts } = await supabase
    .from("posts")
    .select("id, title, slug, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(4);

  return (
    <aside className="space-y-8">
      <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
        <h3 className="font-serif text-xl font-bold border-b pb-4 mb-4">Trending Now</h3>
        {trendingPosts && trendingPosts.length > 0 ? (
          <ul className="space-y-4">
            {trendingPosts.map((post, index) => (
              <li key={post.id} className="flex gap-4 items-start group">
                <span className="text-4xl font-serif font-bold text-muted/40 group-hover:text-primary/40 transition-colors">
                  0{index + 1}
                </span>
                <div className="pt-1">
                  <Link href={`/post/${post.slug}`}>
                    <h4 className="font-medium leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No trending posts right now.</p>
        )}
      </div>

      <div className="rounded-xl border bg-primary text-primary-foreground shadow-sm p-6">
        <h3 className="font-serif text-xl font-bold mb-2">Subscribe</h3>
        <p className="text-sm opacity-90 mb-4">Get the latest editorial insights delivered directly to your inbox.</p>
        <form className="space-y-2">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full px-3 py-2 text-sm rounded-md bg-primary-foreground/10 border-primary-foreground/20 placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50"
          />
          <button type="submit" className="w-full bg-primary-foreground text-primary px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-foreground/90 transition-colors">
            Subscribe Now
          </button>
        </form>
      </div>
    </aside>
  );
}
