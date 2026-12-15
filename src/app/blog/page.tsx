import type { Metadata } from "next";
import { WritingList } from "@/components/portfolio/writing-list";
import { getPublishedPosts } from "@/lib/server/blog-posts";
import { siteUrl } from "@/lib/site-config";

const blogOgImageUrl = `${siteUrl}/blog/opengraph-image`;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes, delivery breakdowns, and project writeups by Daniel Hachac Salas.",
  alternates: {
    canonical: "/blog",
  },
  keywords: [
    "Daniel Hachac Salas blog",
    "Daniel Hachac",
    "Daniel Salas",
    "developer blog",
    "engineering notes",
    "project breakdowns",
    "delivery writeups",
  ],
  openGraph: {
    title: "Blog | Daniel Hachac Salas",
    description:
      "Engineering notes, delivery breakdowns, and project writeups.",
    url: `${siteUrl}/blog`,
    type: "website",
    images: [
      {
        url: blogOgImageUrl,
        width: 1200,
        height: 630,
        alt: "Daniel Hachac Salas Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Daniel Hachac Salas",
    description:
      "Engineering notes, delivery breakdowns, and project writeups.",
    images: [blogOgImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog",
    url: `${siteUrl}/blog`,
    description:
      "Published engineering notes and project writeups by Daniel Hachac Salas.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/blog/${post.slug}`,
        item: {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          keywords: post.tags,
          datePublished: post.publishedAt?.toISOString() ?? post.updatedAt.toISOString(),
          author: {
            "@type": "Person",
            name: "Daniel Hachac Salas",
            url: siteUrl,
          },
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
    ],
  };

  return (
    <div className="space-y-10 pb-16">
      <script type="application/ld+json">{serializeJsonLd(blogJsonLd)}</script>
      <script type="application/ld+json">
        {serializeJsonLd(breadcrumbJsonLd)}
      </script>

      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Writing / Notes</h1>
        <p className="text-muted-foreground">
          Notes on delivery, integrations, and Linux VPS operations.
        </p>
      </header>

      <WritingList posts={posts} />
    </div>
  );
}
