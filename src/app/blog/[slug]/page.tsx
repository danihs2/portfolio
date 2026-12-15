import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { hasDatabaseUrl } from "@/lib/server/database";
import { prisma } from "@/lib/server/prisma";
import { siteUrl } from "@/lib/site-config";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

async function getPublishedPost(slug: string) {
  if (!hasDatabaseUrl()) {
    return null;
  }

  return prisma.blogPost.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
    },
    include: {
      author: {
        select: {
          email: true,
        },
      },
    },
  });
}

function formatDate(value: Date | null) {
  if (!value) {
    return "Unpublished";
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  }).format(value);
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    return {
      title: "Blog Entry",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    keywords: post.tags,
    datePublished: post.publishedAt?.toISOString() ?? post.updatedAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: "Daniel Hachac Salas",
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <article className="space-y-10 pb-16">
      <script type="application/ld+json">
        {serializeJsonLd(articleJsonLd)}
      </script>

      <header className="space-y-3">
        <time className="font-mono text-xs text-muted-foreground">
          {formatDate(post.publishedAt)}
        </time>
        <h1 className="text-3xl font-semibold tracking-tight">{post.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        {post.tags.length > 0 ? (
          <p className="font-mono text-xs text-muted-foreground">
            {post.tags.join(" · ")}
          </p>
        ) : null}
      </header>

      <MarkdownContent content={post.content} />
    </article>
  );
}
