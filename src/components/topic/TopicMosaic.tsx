import React from "react";
import { Link } from "../link/Link";
import { TopicIllustration } from "./TopicIllustration";
import { TopicIcon } from "./TopicIcon";
import type { Topic } from "../../constants/topics";

// Below lg (phones, landscape phones, portrait tablets) the tiles scroll in
// one row under the text. Where each tile sits on the wide grid (three columns, four rows): one tall
// tile, two wide ones and six squares, so the mosaic never reads as a table.
const placements = [
  "lg:col-start-1 lg:row-span-2",
  "lg:col-start-2",
  "lg:col-start-3",
  "lg:col-span-2 lg:col-start-2",
  "lg:col-start-1",
  "lg:col-start-2",
  "lg:col-start-3",
  "lg:col-span-2 lg:col-start-1",
  "lg:col-start-3",
];

// The illustration each tile shows, so that neighbours differ.
const variants = [1, 2, 1, 3, 2, 1, 2, 3, 2];

// The home page's picture: one tile per topic, each with its illustration and
// its name, leading to the articles of that topic. On a phone the tiles scroll
// sideways under the text rather than pile up before the articles.
export const TopicMosaic = ({ topics }: { topics: Topic[] }) => (
  <nav aria-label="Topics" className="w-full min-w-0">
    <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-none md:-mx-6 md:px-6 lg:mx-0 lg:grid lg:auto-rows-[8.5rem] lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
      {topics.map((topic, index) => (
        <li key={topic.slug} className={`shrink-0 ${placements[index % placements.length]}`}>
          <Link
            to={`/blog/?topic=${topic.slug}`}
            className="group flex h-40 w-40 flex-col gap-2 rounded-2xl border border-line bg-card p-2.5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent-border lg:h-full lg:w-full"
          >
            <TopicIllustration
              topic={topic.name}
              variant={variants[index % variants.length]}
              className="min-h-0 flex-1 rounded-xl p-2"
            />
            <span className="flex items-center gap-2 px-0.5 min-w-0 text-sm font-semibold text-heading group-hover:text-accent">
              <TopicIcon topic={topic} size="sm" className="!h-6 !w-6 !rounded-md" />
              <span className="truncate">{topic.name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);
