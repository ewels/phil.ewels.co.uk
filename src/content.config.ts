import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const projectsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    projectURL: z.string().url().optional(),
    marketplaceURL: z.string().url().optional(),
    github: z
      .string()
      .regex(/^[a-zA-Z0-9._-]+(\/[a-zA-Z0-9._-]+)?$/)
      .optional(),
    logoImage: z.string().optional(),
    logoImageDark: z.string().optional(),
    iconImage: z.string(),
    iconImageDark: z.string().optional(),
    noIconPadding: z.boolean().optional(),
    heroImage: z.string().optional(),
    heroImageDark: z.string().optional(),
    personal: z.boolean().optional(),
    archived: z.boolean().optional(),
    featured: z.boolean().optional(),
    order: z.number().optional(),
  }),
});
const publicationsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/publications" }),
  schema: z.object({
    doi: z.string(),
    title: z.string(),
    journal: z.string(),
    pubDate: z.date(),
  }),
});
const talksCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/talks" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    online: z.boolean(),
    location: z.string().optional(),
    countryFlag: z.string().optional(),
    type: z.enum(["Talk", "Invited speaker", "Conference talk", "Workshop", "Webinar", "Bytesize"]),
    keynote: z.boolean().optional(),
    eventURLs: z.array(z.string().url()).optional(),
    pdfURLs: z.array(z.string()).optional(),
    // Video ID, optionally with a start time in seconds, e.g. `SQz_Fy4BCCs?t=18506`
    youtubeIDs: z.array(z.string().regex(/^[\w-]{11}(\?t=\d+)?$/)).optional(),
    heroImage: z.string().optional(),
    logoImage: z.string().optional(),
    logoImageDark: z.string().optional(),
    date: z.date(),
  }),
});
const workplaceCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/workplaces" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    location: z.string(),
    URL: z.string().url(),
    logoImage: z.string().optional(),
    logoImageDark: z.string().optional(),
    iconImage: z.string(),
    iconImageDark: z.string().optional(),
    countryFlag: z.string(),
    heroImage: z.string().optional(),
    numPositions: z.number(),
    startDate: z.date(),
    endDate: z.date().optional(),
    hideOnHomepage: z.boolean().optional(),
  }),
});
const educationCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/education" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    location: z.string(),
    URL: z.string().url(),
    logoImage: z.string().optional(),
    logoImageDark: z.string().optional(),
    iconImage: z.string(),
    iconImageDark: z.string().optional(),
    countryFlag: z.string(),
    heroImage: z.string().optional(),
    startDate: z.date(),
    endDate: z.date().optional(),
    hideOnHomepage: z.boolean().optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
  publications: publicationsCollection,
  talks: talksCollection,
  workplaces: workplaceCollection,
  education: educationCollection,
};
