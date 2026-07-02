import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { LocalDate } from "@/components/LocalDate";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Resources & Blog",
  description:
    "Articles, scripture-anchored insights, and downloadable resources for career, business, and financial growth.",
};

export default async function ResourcesPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Insights for the journey"
        intro="Practical articles and scripture-anchored wisdom across all five tracks."
      />

      <section className="py-16">
        <Container>
          {posts.length === 0 ? (
            <p className="text-navy-600">
              No articles published yet — check back soon, or join the newsletter
              to be notified.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/resources/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition hover:border-gold-400 hover:shadow-md"
                >
                  <div className="h-32 bg-gradient-to-br from-navy-800 to-navy-600" aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6">
                    {post.category && (
                      <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                        {post.category}
                      </p>
                    )}
                    <h2 className="mt-2 text-lg font-bold group-hover:text-gold-600">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mt-2 line-clamp-3 text-sm text-navy-700">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between text-xs text-navy-500">
                      {post.published_at && <LocalDate iso={post.published_at} />}
                      <span className="font-semibold text-gold-600">Read more →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
