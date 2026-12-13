// Articles meant to be read in order (`series` in their front matter). A series
// has a page of its own (/series/<slug>/), and each of its articles links to
// the one before and the one after. The order is the publication date.
export interface Series {
  name: string;
  slug: string;
  description: string;
}

export const series: Series[] = [
  {
    name: "Design patterns in C#",
    slug: "design-patterns-in-csharp",
    description:
      "Classic design patterns, from the Gang of Four and a few others, each on a real use case in a .NET code base.",
  },
  {
    name: "DDD in C#",
    slug: "ddd-in-csharp",
    description: "Domain-driven design in C#: value objects, repositories, aggregates and an anti-corruption layer.",
  },
  {
    name: "Modular monolith",
    slug: "modular-monolith",
    description: "One deployable, several modules: how each keeps its own data and how they talk to each other.",
  },
  {
    name: "Real time",
    slug: "real-time",
    description: "Pushing changes from an ASP.NET Core server to an Angular app, from server-sent events to SignalR.",
  },
  {
    name: "Building this blog",
    slug: "building-this-blog",
    description:
      "How Blouppy itself is built: the move to Astro, comments, styles, a Content Security Policy and cookie consent.",
  },
  {
    name: "Angular tooling",
    slug: "angular-tooling",
    description: "Formatting, linting and Git hooks for an Angular project.",
  },
];

export const seriesByName = (name: string | null | undefined) => series.find((item) => item.name === name);
