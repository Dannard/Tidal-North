import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJournalPostBySlug, getJournalPosts } from "@/lib/journal";
import { createMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const posts = await getJournalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    return createMetadata({
      title: "Journal",
      description: "Journal article",
      path: `/journal/${slug}`,
    });
  }

  return createMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    path: `/journal/${slug}`,
    image: post.frontmatter.coverImage,
  });
}

export default async function JournalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl space-y-8 px-5 py-14 md:px-10">
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-[0.15em] text-seafoam">
          {new Date(post.frontmatter.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          • {post.frontmatter.readingTime}
        </p>
        <h1 className="font-display text-6xl uppercase leading-[0.92]">{post.frontmatter.title}</h1>
        <p className="text-sm text-white/70">{post.frontmatter.excerpt}</p>
      </header>

      <Image
        src={post.frontmatter.coverImage}
        alt={post.frontmatter.title}
        width={1800}
        height={1200}
        sizes="(min-width: 1024px) 896px, 100vw"
        className="h-[420px] w-full object-cover"
      />

      <div className="prose-journal">{post.content}</div>
    </article>
  );
}
