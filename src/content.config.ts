import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

export const WORK_CATEGORIES = [
  "Data Analytics & BI",
  "Data Science",
  "AI & Machine Learning",
  "Web & Applications",
] as const;

export const WORK_TYPES = [
  "research",
  "product",
  "professional",
  "freelance",
  "experimental",
] as const;

export const WORK_STATUSES = [
  "published",
  "in-development",
  "research",
  "archived",
] as const;

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        summary: z.string().min(1),
        categories: z.array(z.enum(WORK_CATEGORIES)).min(1),
        projectType: z.enum(WORK_TYPES),
        featured: z.boolean().default(false),
        featuredOrder: z.number().int().positive().optional(),
        status: z.enum(WORK_STATUSES),
        draft: z.boolean().default(true),
        date: z.coerce.date().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        coverPosition: z.string().default("center center"),
        role: z.string().min(1),
        organization: z.string().optional(),
        stack: z.array(z.string()).default([]),
        demoUrl: z.string().url().optional(),
        repoUrl: z.string().url().optional(),
        slidesEmbedUrl: z.string().url().optional(),
        slidesTitle: z.string().optional(),
        confidentialityNote: z.string().optional(),
      })
      .superRefine((data, ctx) => {
        if (!data.draft && !data.cover) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["cover"],
            message: "Published work entries must include a local cover image.",
          });
        }
        if (!data.draft && (!data.coverAlt || data.coverAlt.trim().length === 0)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["coverAlt"],
            message: "Published work entries must include non-empty coverAlt text.",
          });
        }
        if (!data.draft && data.featured && data.featuredOrder === undefined) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["featuredOrder"],
            message: "Featured published work entries must specify featuredOrder.",
          });
        }
      }),
});

export const collections = { work };
