import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArticleCard } from "../article-card/ArticleCard";
import { ArticleRow } from "../article-card/ArticleRow";
import type { ArticleSummaryEdge } from "../../lib/posts";
import { topicBySlug, topics } from "../../constants/topics";

// Cards: three columns on a wide screen, so nine is three full rows. The
// list is denser and reveals more at a time.
const PAGE_SIZE = { cards: 9, list: 20 } as const;

type View = keyof typeof PAGE_SIZE;
const VIEW_KEY = "blouppy-articles-view";

const readViewFromStorage = (): View => {
  try {
    return window.localStorage.getItem(VIEW_KEY) === "cards" ? "cards" : "list";
  } catch {
    return "list";
  }
};

// "December 10, 2026" -> "December 2026": the list is grouped by month.
const monthOf = (date: string) => date.replace(/ \d{2},/, "");

const groupByMonth = (edges: ArticleSummaryEdge[]) =>
  edges.reduce<{ month: string; edges: ArticleSummaryEdge[] }[]>((groups, edge) => {
    const month = monthOf(edge.node.frontmatter.date);
    const last = groups[groups.length - 1];
    if (last && last.month === month) last.edges.push(edge);
    else groups.push({ month, edges: [edge] });
    return groups;
  }, []);

interface ArticleIndexProps {
  articles: ArticleSummaryEdge[];
}

const readTopicFromUrl = () => {
  const slug = new URLSearchParams(window.location.search).get("topic");
  return topicBySlug(slug)?.slug ?? null;
};

// The Articles page: every post, as a list grouped by month or as a grid of
// cards, filtered by topic and revealed as the reader scrolls. The topic lives
// in the URL (/blog/?topic=security) so a filtered list can be shared; the
// view is the reader's choice, kept in localStorage.
export const ArticleIndex = ({ articles }: ArticleIndexProps) => {
  // The HTML is built without a query string, so the topic is read once the
  // page has hydrated: reading it during the first render would not match.
  const [topicSlug, setTopicSlug] = useState<string | null>(null);
  const [urlRead, setUrlRead] = useState(false);
  const [view, setView] = useState<View>("list");
  const [visible, setVisible] = useState<number>(PAGE_SIZE.list);
  const sentinel = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const byTopic = new Map<string, number>();
    articles.forEach(({ node }) => {
      const name = node.frontmatter.topic;
      if (name) byTopic.set(name, (byTopic.get(name) ?? 0) + 1);
    });
    return byTopic;
  }, [articles]);

  const active = topicBySlug(topicSlug);
  const pool = useMemo(
    () => (active ? articles.filter(({ node }) => node.frontmatter.topic === active.name) : articles),
    [articles, active],
  );
  const shown = pool.slice(0, visible);
  const hasMore = visible < pool.length;

  const selectTopic = (slug: string | null) => {
    setTopicSlug((current) => (current === slug ? null : slug));
    setVisible(PAGE_SIZE[view]);
  };

  const selectView = (next: View) => {
    setView(next);
    setVisible((count) => Math.max(count, PAGE_SIZE[next]));
    try {
      window.localStorage.setItem(VIEW_KEY, next);
    } catch {
      // Private mode or storage disabled: the choice lasts for this visit.
    }
  };

  useEffect(() => {
    // Deliberately after hydration (see above): the query string is not in the HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTopicSlug(readTopicFromUrl());
    const stored = readViewFromStorage();
    setView(stored);
    setVisible(PAGE_SIZE[stored]);
    setUrlRead(true);
  }, []);

  useEffect(() => {
    if (!urlRead) return;
    const url = new URL(window.location.href);
    if (topicSlug) url.searchParams.set("topic", topicSlug);
    else url.searchParams.delete("topic");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }, [topicSlug, urlRead]);

  // Load the next nine a little before the end of the grid comes into view.
  useEffect(() => {
    const element = sentinel.current;
    if (!element || !hasMore || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setVisible((count) => count + PAGE_SIZE[view]);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasMore, shown.length, view]);

  const chipClassName = (isActive: boolean) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? "border-accent-border bg-accent-soft text-accent"
        : "border-line bg-card text-body hover:border-accent-border hover:text-accent"
    }`;

  return (
    <>
      <section aria-labelledby="articles-title" id="articles" className="scroll-mt-24">
        <div className={`mb-6 flex flex-col gap-4 lg:flex-row lg:items-center ${active ? "lg:justify-between" : ""}`}>
          {/* The page title already says "Articles": the heading shows only for a topic. */}
          <h2
            id="articles-title"
            className={active ? "text-3xl font-extrabold tracking-tight text-heading" : "sr-only"}
          >
            {active ? active.name : "All articles"}
          </h2>
          {/* On a phone the topics scroll sideways rather than wrap. */}
          <ul
            className={`-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none md:mx-0 md:flex-wrap md:overflow-visible md:px-0 ${active ? "lg:justify-end" : ""}`}
            aria-label="Filter by topic"
          >
            <li className="shrink-0">
              <button
                type="button"
                className={chipClassName(!active)}
                aria-pressed={!active}
                onClick={() => selectTopic(null)}
              >
                All
              </button>
            </li>
            {topics
              .filter((topic) => counts.has(topic.name))
              .map((topic) => (
                <li key={topic.slug} className="shrink-0">
                  <button
                    type="button"
                    className={chipClassName(active?.slug === topic.slug)}
                    aria-pressed={active?.slug === topic.slug}
                    onClick={() => selectTopic(topic.slug)}
                  >
                    {topic.name}
                  </button>
                </li>
              ))}
          </ul>
        </div>

        <div className="-mt-2 mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-base text-muted" aria-live="polite">
            {active ? `${active.description} ` : ""}
            {pool.length} article{pool.length === 1 ? "" : "s"}.
          </p>
          <div role="group" aria-label="View" className="flex rounded-lg bg-subtle p-0.5 text-sm">
            {(["list", "cards"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => selectView(option)}
                className={`rounded-md px-3.5 py-1.5 font-medium transition-colors ${
                  view === option ? "bg-card text-heading shadow-xs" : "text-muted hover:text-heading"
                }`}
              >
                {option === "list" ? "List" : "Cards"}
              </button>
            ))}
          </div>
        </div>

        {view === "cards" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map(({ node }) => (
              <ArticleCard key={node.id} article={node} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {groupByMonth(shown).map(({ month, edges }) => (
              <section key={month} aria-label={month}>
                <h3 className="mb-2 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.12em] text-accent after:h-px after:flex-1 after:bg-gradient-to-r after:from-accent-border after:to-transparent">
                  {month}
                </h3>
                <ul className="flex flex-col gap-1">
                  {edges.map(({ node }) => (
                    <li key={node.id}>
                      <ArticleRow article={node} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {hasMore && (
          <div ref={sentinel} className="mt-10 flex justify-center">
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={() => setVisible((count) => count + PAGE_SIZE[view])}
            >
              Show more
            </button>
          </div>
        )}
      </section>
    </>
  );
};
