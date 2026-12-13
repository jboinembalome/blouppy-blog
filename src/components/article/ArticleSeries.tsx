import React from "react";
import { Link } from "../link/Link";

export interface SeriesPart {
  title: string;
  slug: string;
}

export interface ArticleSeriesInfo {
  name: string;
  // The series page (/series/<slug>/).
  path: string;
  // The parts in reading order, and where this article stands among them.
  parts: SeriesPart[];
  index: number;
}

// Under the article's header: which series it belongs to, and where it stands.
export const ArticleSeriesBanner = ({ series }: { series: ArticleSeriesInfo }) => (
  <p className="rounded-xl border border-accent-border bg-accent-soft px-4 py-3 text-sm text-body">
    Part {series.index + 1} of {series.parts.length} in the series{" "}
    <Link to={series.path} className="font-semibold text-accent hover:underline">
      {series.name}
    </Link>
    .
  </p>
);

// After the article: the part before and the part after.
export const ArticleSeriesNav = ({ series }: { series: ArticleSeriesInfo }) => {
  const previous = series.parts[series.index - 1];
  const next = series.parts[series.index + 1];
  const cell =
    "group flex flex-col gap-1 rounded-xl border border-line bg-card p-4 transition hover:border-accent-border";

  return (
    <nav aria-label={`Series: ${series.name}`} className="mt-14 border-t border-line pt-10">
      <h2 className="mb-1 text-xl font-semibold text-heading">
        <Link to={series.path} className="hover:text-accent">
          {series.name}
        </Link>
      </h2>
      <p className="mb-6 text-sm text-muted">
        Part {series.index + 1} of {series.parts.length}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link to={previous.slug} className={cell} rel="prev">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">← Previous</span>
            <span className="font-semibold leading-snug text-heading group-hover:text-accent">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link to={next.slug} className={`${cell} sm:text-right`} rel="next">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">Next →</span>
            <span className="font-semibold leading-snug text-heading group-hover:text-accent">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
};
