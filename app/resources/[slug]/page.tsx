import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { LocalDate } from "@/components/LocalDate";
import { getPost, getPosts } from "@/lib/posts";

// Pre-render published posts at build time; new ones appear via ISR.
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.category ?? "Resources"} title={post.title} />

      <article className="py-16">
        <Container className="max-w-prose">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-navy-500">
            {post.author && <span>By {post.author}</span>}
            {post.published_at && (
              <>
                <span aria-hidden="true">·</span>
                <LocalDate iso={post.published_at} />
              </>
            )}
          </div>

          <div className="prose-kwla">
            {(post.body ?? "").split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 border-t border-navy-100 pt-6">
            <Link
              href="/resources"
              className="text-sm font-semibold text-gold-600 hover:text-gold-500"
            >
              ← All resources
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
