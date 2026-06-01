import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Case studies live as Markdown in src/content/projects/*.md.
// Adding a third project later is one new file with this frontmatter —
// the /projects index and /projects/[slug] route pick it up automatically.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    // Short card title shown on the homepage / index grid.
    cardTitle: z.string(),
    tags: z.array(z.string()),
    tools: z.string(),
    duration: z.string(),
    role: z.string(),
    tagline: z.string(),
    outcome: z.string(),
    // Optional metric chips, shown on the flagship card on the homepage.
    highlights: z.array(z.string()).optional(),
    // Lower number = shown first. Featured cards on the homepage use this.
    order: z.number(),
  }),
});

export const collections = { projects };
