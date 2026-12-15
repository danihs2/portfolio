import Link from "next/link";

type Post = {
  id: string | number;
  slug: string;
  title: string;
  publishedAt: Date | null;
  updatedAt: Date;
};

export function WritingList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No published notes yet.</p>
    );
  }

  return (
    <ul className="divide-y divide-border border-y border-border">
      {posts.map((post) => (
        <li key={post.id} className="flex gap-6 py-2">
          <time className="w-12 shrink-0 font-mono text-sm text-muted-foreground">
            {(post.publishedAt ?? post.updatedAt).getFullYear()}
          </time>
          <Link href={`/blog/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
