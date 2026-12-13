import React from "react";
import { BlouppyIcon } from "../icons/svg/BlouppyIcon";

// After an article whose examples come from Blouppy Starter: one place that
// points to the complete code, rather than links spread through the text.
export const ArticleStarter = ({ href }: { href: string }) => (
  <aside className="mt-14 flex flex-col gap-4 rounded-2xl border border-accent-border bg-accent-soft p-6 sm:flex-row sm:items-center sm:gap-6">
    <BlouppyIcon className="h-12 w-12 shrink-0" aria-hidden="true" />
    <div className="flex-1">
      <p className="font-semibold text-heading">See it in a complete code base</p>
      <p className="mt-1 text-sm leading-relaxed text-body">
        The examples in this article come from Blouppy Starter, where the whole implementation runs and is tested.
      </p>
    </div>
    <a href={href} className="btn btn-sm shrink-0 self-start sm:self-center" rel="noopener">
      Read the documentation
    </a>
  </aside>
);
