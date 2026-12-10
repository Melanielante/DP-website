import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/design/Sections";
import PageHero from "@/components/ui/PageHero";
import { getStory, perspectiveNote, publishedStories } from "@/content/stories";

// The whole page depends on the slug, so it can't share an App Shell across links.
// Pages are prerendered via generateStaticParams, so blocking on navigation is still fast.
// See node_modules/next/dist/docs/messages/instant-shell-url-data.md ("Allow blocking route").
export const instant = false;

export function generateStaticParams() {
  return publishedStories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getStory(slug);
  if (!s) return {};
  return { title: s.title, description: s.excerpt };
}

export default async function ResourceArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const s = getStory(slug);
  if (!s) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${s.kind === "perspective" ? "Editorial perspective" : "Story"} · ${s.category}`}
        title={s.title}
        intro={s.excerpt}
        image={s.image?.src}
        imageAlt={s.image?.alt}
      />
      <section className="section bg-white">
        <article className="container-site max-w-[750px]">
          {s.body.map((p) => (
            <p key={p.slice(0, 40)} className="mb-5 text-lg">
              {p}
            </p>
          ))}
          {s.kind === "perspective" && (
            <p className="mt-8 rounded-2xl bg-teal-tint p-5 text-teal-dark">{perspectiveNote}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/resources" className="btn-outline">← Back to Resources</Link>
            {s.programme && (
              <Link href={`/programmes/${s.programme}`} className="btn-secondary">
                About this programme
              </Link>
            )}
          </div>
        </article>
      </section>
      <FinalCta />
    </>
  );
}
