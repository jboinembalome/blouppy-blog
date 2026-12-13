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
    description: "The Gang of Four patterns that still earn their place in a .NET code base, each on a real use case.",
  },
  {
    name: "DDD in C#",
    slug: "ddd-in-csharp",
    description:
      "The building blocks of domain-driven design in C#: value objects, aggregates, repositories, the unit of work and results.",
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
