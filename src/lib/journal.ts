import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import type { JournalPost } from "@/types/domain";

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

type JournalFrontmatter = Omit<JournalPost, "slug">;

async function readJournalFile(slug: string) {
  const filePath = path.join(JOURNAL_DIR, `${slug}.mdx`);
  return fs.readFile(filePath, "utf8");
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  const files = await fs.readdir(JOURNAL_DIR);
  const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const source = await readJournalFile(slug);
      const { data } = matter(source);

      return {
        ...(data as JournalFrontmatter),
        slug,
      };
    }),
  );

  return posts.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export async function getJournalPostBySlug(slug: string) {
  try {
    const source = await readJournalFile(slug);
    const { data, content } = matter(source);

    const { content: compiledContent } = await compileMDX<JournalFrontmatter>({
      source: content,
      options: {
        parseFrontmatter: false,
      },
    });

    return {
      frontmatter: {
        ...(data as JournalFrontmatter),
        slug,
      },
      content: compiledContent,
    };
  } catch {
    return null;
  }
}
