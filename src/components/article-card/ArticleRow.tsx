import React from "react";
import { Link } from "../link/Link";
import { TopicIllustration } from "../topic/TopicIllustration";
import { TopicIcon } from "../topic/TopicIcon";
import { topicByName } from "../../constants/topics";
import type { ArticleSummary } from "../../lib/posts";

// One line of the Articles page's list view: the topic's illustration, then
// the topic, the date, the title and the description on one line (two on a
// phone). Denser than a card: about ten fit on a screen.
export const ArticleRow = ({ article }: { article: ArticleSummary }) => {
  const { title, date, description, topic, illustration } = article.frontmatter;
  const found = topicByName(topic);

  return (
    <Link
      to={article.fields.slug}
      className="group grid grid-cols-[5.5rem_1fr] items-center gap-4 rounded-2xl border border-transparent p-2 transition duration-200 hover:border-line hover:bg-card hover:shadow-xs sm:grid-cols-[9rem_1fr_1.5rem] sm:gap-6 sm:p-3"
    >
      <TopicIllustration topic={topic} variant={illustration} className="h-[5.5rem] rounded-xl p-2 sm:h-24 sm:p-2.5" />
      <span className="flex min-w-0 flex-col gap-1.5">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint sm:text-sm">
          {found && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft py-0.5 pl-1 pr-2.5 text-xs font-semibold text-accent">
              <TopicIcon topic={found} size="sm" className="!h-5 !w-5 !bg-transparent" />
              {found.name}
            </span>
          )}
          <span>
            {date} · {article.timeToRead} min read
          </span>
        </span>
        <span className="text-base font-semibold leading-snug text-heading group-hover:text-accent sm:text-lg">
          {title}
        </span>
        <span className="line-clamp-2 text-sm leading-relaxed text-muted sm:line-clamp-1">
          {description ?? article.excerpt}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="hidden text-xl text-faint transition group-hover:translate-x-1 group-hover:text-accent sm:block"
      >
        →
      </span>
    </Link>
  );
};
