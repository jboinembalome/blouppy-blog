import type { APIRoute } from "astro";
import { getPosts, summarize, type Post } from "../../lib/posts";
import { renderShareImage } from "../../lib/og";

// /og/<article>.jpg: the image a shared link to the article shows.
export const getStaticPaths = () =>
  getPosts().map((post) => ({ params: { slug: post.slug.slice("/blog/".length, -1) }, props: { post } }));

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Post };
  const { timeToRead } = await summarize(post);
  const { title, topic, illustration } = post.frontmatter;
  const image = await renderShareImage({ title, topic, illustration, readingTime: timeToRead });
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
};
