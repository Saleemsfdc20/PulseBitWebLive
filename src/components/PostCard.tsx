import Link from "next/link";
import { format } from "date-fns";

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  hero_image_url: string | null;
  published_at: string | null;
  category: {
    name: string;
    slug: string;
  } | null;
  author: {
    full_name: string | null;
    avatar_url: string | null;
  } | null;
}

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const publishedDate = post.published_at ? new Date(post.published_at) : new Date();

  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md h-full flex flex-col md:flex-row">
        {post.hero_image_url && (
          <div className="md:w-1/2 aspect-video md:aspect-auto overflow-hidden relative">
            <img
              src={post.hero_image_url}
              alt={post.title}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="p-6 md:p-8 flex flex-col justify-center flex-1">
          {post.category && (
            <Link
              href={`/category/${post.category.slug}`}
              className="text-primary font-medium text-sm tracking-widest uppercase mb-3 inline-block hover:underline"
            >
              {post.category.name}
            </Link>
          )}
          <Link href={`/post/${post.slug}`} className="block">
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight mb-4 group-hover:text-primary transition-colors">
              {post.title}
            </h2>
            {post.excerpt && (
              <p className="text-muted-foreground text-lg mb-6 line-clamp-3">
                {post.excerpt}
              </p>
            )}
          </Link>
          <div className="flex items-center gap-3 mt-auto">
            {post.author?.avatar_url && (
              <img
                src={post.author.avatar_url}
                alt={post.author.full_name || "Author"}
                className="w-10 h-10 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-sm font-medium">{post.author?.full_name || "Editorial Team"}</p>
              <p className="text-xs text-muted-foreground">{format(publishedDate, "MMMM d, yyyy")}</p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md h-full">
      {post.hero_image_url && (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={post.hero_image_url}
            alt={post.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        {post.category && (
          <Link
            href={`/category/${post.category.slug}`}
            className="text-primary font-medium text-xs tracking-widest uppercase mb-2 inline-block hover:underline"
          >
            {post.category.name}
          </Link>
        )}
        <Link href={`/post/${post.slug}`} className="block mb-3 flex-1">
          <h3 className="font-serif text-xl font-bold tracking-tight group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
              {post.excerpt}
            </p>
          )}
        </Link>
        <div className="flex items-center justify-between mt-auto pt-4 border-t">
          <p className="text-xs font-medium">{post.author?.full_name || "Editorial Team"}</p>
          <p className="text-xs text-muted-foreground">{format(publishedDate, "MMM d, yyyy")}</p>
        </div>
      </div>
    </article>
  );
}
