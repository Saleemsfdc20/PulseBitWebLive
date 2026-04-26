import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logout } from "@/app/login/actions";
import { Button } from "@/components/ui/button";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-[calc(100vh-16rem)] flex-col lg:flex-row">
      <aside className="w-full lg:w-64 border-r bg-muted/30">
        <div className="flex h-full flex-col px-4 py-8">
          <h2 className="mb-6 px-2 text-xs font-semibold tracking-tight text-muted-foreground uppercase">
            Admin Panel
          </h2>
          <nav className="space-y-1 flex-1">
            <Link
              href="/admin"
              className="flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-muted hover:text-foreground transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/create"
              className="flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-muted hover:text-foreground transition-colors"
            >
              Create New Post
            </Link>
          </nav>
          <div className="px-2 mt-auto">
            <form action={logout}>
              <Button variant="outline" className="w-full" type="submit">
                Log out
              </Button>
            </form>
          </div>
        </div>
      </aside>
      <main className="flex-1 p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
