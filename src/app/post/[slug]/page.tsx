import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("title, seo_title, seo_description, excerpt, hero_image_url")
    .eq("slug", slug)
    .single();

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    openGraph: {
      images: post.hero_image_url ? [post.hero_image_url] : [],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("posts")
    .select(`
      *,
      category:categories(name, slug),
      author:profiles(full_name, avatar_url)
    `)
    .eq("slug", slug)
    .single();

  if (!post || post.status !== "published") {
    notFound();
  }

  const publishedDate = post.published_at ? new Date(post.published_at) : new Date();

  return (
    <article className="min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 max-w-4xl text-center">
        {post.category && (
          <span className="text-primary font-medium tracking-widest uppercase mb-6 inline-block">
            {post.category.name}
          </span>
        )}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-tight">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10">
            {post.excerpt}
          </p>
        )}
        <div className="flex items-center justify-center gap-4">
          {post.author?.avatar_url && (
            <img
              src={post.author.avatar_url}
              alt={post.author.full_name || "Author"}
              className="w-12 h-12 rounded-full object-cover"
            />
          )}
          <div className="text-left">
            <p className="font-medium text-lg">{post.author?.full_name || "Editorial Team"}</p>
            <p className="text-muted-foreground">{format(publishedDate, "MMMM d, yyyy")}</p>
          </div>
        </div>
      </header>

      {post.hero_image_url && (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl mb-16">
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
            <img
              src={post.hero_image_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl pb-24">
        {/* Render HTML content. We use dangerouslySetInnerHTML here since it's a rich text editor output. */}
        <div 
          className="prose prose-lg dark:prose-invert max-w-none 
            prose-headings:font-serif prose-headings:font-bold prose-headings:tracking-tight
            prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: post.body || "" }}
        />
      </div>
    </article>
  );
}
