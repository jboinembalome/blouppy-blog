import React from "react";
import { newsletterAction } from "../../constants/newsletter";

// At the end of an article: new articles by email, sent by Buttondown from the
// RSS feed. The form posts straight to Buttondown, in a new tab.
export const ArticleNewsletter = ({ username }: { username: string }) => (
  <aside className="mt-10 rounded-2xl border border-line bg-card p-6">
    <p className="font-semibold text-heading">New articles by email</p>
    <p className="mt-1 text-sm text-muted">
      One email per article, nothing else. Prefer a reader?{" "}
      <a href="/rss.xml" className="text-accent underline-offset-2 hover:underline">
        Use the RSS feed
      </a>
      .
    </p>
    <form
      action={newsletterAction(username)}
      method="post"
      target="_blank"
      className="mt-4 flex flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        className="flex-1 rounded-lg border border-line bg-subtle px-4 py-2 text-body"
      />
      <button type="submit" className="btn btn-sm">
        Subscribe
      </button>
    </form>
  </aside>
);
