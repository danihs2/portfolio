import { hasDatabaseUrl } from "@/lib/server/database";
import { prisma } from "@/lib/server/prisma";

export async function getPublishedPosts() {
  if (!hasDatabaseUrl()) {
    return [];
  }

  return prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ publishedAt: "desc" }, { updatedAt: "desc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      tags: true,
      publishedAt: true,
      updatedAt: true,
    },
  });
}
