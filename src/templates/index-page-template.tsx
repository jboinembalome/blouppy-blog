import React from "react";
import { Link } from "../components/link/Link";
import { HomeArticles } from "../components/article-index/HomeArticles";
import { TopicMosaic } from "../components/topic/TopicMosaic";
import { topics, type Topic } from "../constants/topics";
import type { ArticleSummaryEdge } from "../lib/posts";

interface IndexPageTemplateProps {
  title: string;
  subheading: string;
  articles: ArticleSummaryEdge[];
}

// The hero: the text beside a mosaic of the topics, with the glow and shapes
// of the Starter's landing in its margins.
const Hero = ({
  title,
  subheading,
  shownTopics,
}: Pick<IndexPageTemplateProps, "title" | "subheading"> & { shownTopics: Topic[] }) => (
  <header className="home-hero flamingo-glow relative isolate overflow-hidden">
    <div className="flamingo-shapes home-hero-shapes" aria-hidden="true">
      <span className="flamingo-shape flamingo-blur home-hero-left" />
      <span className="flamingo-shape flamingo-blur home-hero-right" />
      <span className="flamingo-shape flamingo-blur home-hero-bottom" />
      <span className="flamingo-shape home-hero-ring" />
    </div>
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-10 pt-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:px-6 md:pb-16 md:pt-14 lg:px-8">
      <div>
        <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl sm:leading-none lg:text-[3.5rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted sm:text-xl sm:leading-7">{subheading}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/blog/" className="btn btn-lg max-sm:flex-1">
            Read the articles
          </Link>
          <Link to="/about" className="btn-outline btn-lg max-sm:flex-1">
            About
          </Link>
        </div>
      </div>
      <TopicMosaic topics={shownTopics} />
    </div>
  </header>
);

export const IndexPageTemplate = ({ title, subheading, articles }: IndexPageTemplateProps) => {
  const shownTopics = topics.filter((topic) => articles.some(({ node }) => node.frontmatter.topic === topic.name));
  return (
    <>
      <Hero title={title} subheading={subheading} shownTopics={shownTopics} />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 md:px-6 md:pb-20 lg:px-8">
        <HomeArticles articles={articles} />
      </div>
    </>
  );
};
