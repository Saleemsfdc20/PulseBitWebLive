import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { createPost } from "./actions";

export default async function CreatePostPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase.from("categories").select("id, name");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold tracking-tight">Create New Post</h1>
        <p className="text-muted-foreground mt-1">Write and publish a new editorial piece.</p>
      </div>

      <form action={createPost} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="w-full rounded-md border bg-background px-3 py-2 text-xl font-serif"
                placeholder="Enter an engaging title..."
              />
            </div>

            <div>
              <label htmlFor="slug" className="block text-sm font-medium mb-2">Slug</label>
              <input
                type="text"
                id="slug"
                name="slug"
                required
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="e.g. the-future-of-design"
              />
            </div>

            <div>
              <label htmlFor="excerpt" className="block text-sm font-medium mb-2">Excerpt</label>
              <textarea
                id="excerpt"
                name="excerpt"
                rows={3}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="A brief summary of the post..."
              />
            </div>

            <div>
              <label htmlFor="body" className="block text-sm font-medium mb-2">Content (HTML)</label>
              <textarea
                id="body"
                name="body"
                rows={15}
                required
                className="w-full rounded-md border bg-background px-3 py-2 font-mono text-sm"
                placeholder="<p>Start writing your content here...</p>"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="font-semibold mb-4 border-b pb-2">Publishing</h3>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="status" className="block text-sm font-medium mb-2">Status</label>
                  <select
                    id="status"
                    name="status"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="category_id" className="block text-sm font-medium mb-2">Category</label>
                  <select
                    id="category_id"
                    name="category_id"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select a category</option>
                    {categories?.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t">
                <Button type="submit" className="w-full">
                  Save Post
                </Button>
              </div>
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="font-semibold mb-4 border-b pb-2">Media</h3>
              <div>
                <label htmlFor="hero_image_url" className="block text-sm font-medium mb-2">Hero Image URL</label>
                <input
                  type="url"
                  id="hero_image_url"
                  name="hero_image_url"
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
