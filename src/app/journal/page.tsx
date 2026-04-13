import Image from "next/image";
import Link from "next/link";
import { getJournalPosts } from "@/lib/journal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Journal",
  description: "Editorial updates on local surf conditions, gear choices, and community sessions.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getJournalPosts();

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-14 md:px-10">
      <section className="space-y-4 border-b border-white/10 pb-8">
        <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Journal</p>
        <h1 className="font-display text-6xl uppercase leading-[0.92] md:text-7xl">
          Surf notes, event debriefs, and local knowledge.
        </h1>
      </section>

      <section className="grid gap-10 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="space-y-4">
            <Link href={`/journal/${post.slug}`} className="block overflow-hidden">
              <Image
                src={post.coverImage}
                alt={post.title}
                width={1800}
                height={1200}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-72 w-full object-cover"
              />
            </Link>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-white/60">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                • {post.readingTime}
              </p>
              <h2 className="mt-1 text-3xl font-semibold">
                <Link href={`/journal/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-2 text-sm text-white/75">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
