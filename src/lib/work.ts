import { getCollection, type CollectionEntry } from "astro:content";

export type WorkEntry = CollectionEntry<"work">;

/**
 * Returns all non-draft work entries for production routes.
 * Validates unique featuredOrder values at build time.
 */
export async function getPublishedWork(): Promise<WorkEntry[]> {
  const entries = await getCollection("work", ({ data }) => !data.draft);

  const seenOrders = new Set<number>();
  for (const entry of entries) {
    if (entry.data.featured && entry.data.featuredOrder !== undefined) {
      if (seenOrders.has(entry.data.featuredOrder)) {
        throw new Error(
          `Duplicate featuredOrder ${entry.data.featuredOrder} found in work entry "${entry.id}".`
        );
      }
      seenOrders.add(entry.data.featuredOrder);
    }
  }

  return entries.sort((a, b) => {
    const aOrder = a.data.featuredOrder ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.data.featuredOrder ?? Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;

    const aDate = a.data.date ? a.data.date.getTime() : 0;
    const bDate = b.data.date ? b.data.date.getTime() : 0;
    return bDate - aDate;
  });
}

/**
 * Returns up to `limit` featured, non-draft work entries ordered by `featuredOrder`.
 */
export async function getFeaturedWork(limit = 3): Promise<WorkEntry[]> {
  const published = await getPublishedWork();
  return published.filter((entry) => entry.data.featured).slice(0, limit);
}
