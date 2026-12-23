import { beforeEach, describe, expect, it, vi } from "vitest";

const getListedArticles = vi.hoisted(() => vi.fn());
vi.mock("@/lib/blog/repository", () => ({ getListedArticles }));

import * as route from "../sitemap";

const article = (slug: string) => ({
  slug,
  modifiedAt: "2026-12-23",
  category: "industry-insights",
  secondaryCategories: [],
});

const urls = async () => (await route.default()).map((e) => e.url);

describe("sitemap.xml", () => {
  beforeEach(() => getListedArticles.mockReset());

  // Vercel ships a prerendered sitemap.xml as a fixed file, so `revalidate`
  // and revalidatePath() do nothing there: new posts stayed out until the
  // next deploy. It has to be rendered on request.
  it("is rendered on request, not prerendered", () => {
    const config = route as { dynamic?: string; revalidate?: number };
    expect(config.dynamic).toBe("force-dynamic");
    expect(config.revalidate).toBeUndefined();
  });

  it("lists an article as soon as the blog does", async () => {
    getListedArticles.mockResolvedValue([article("first")]);
    expect(await urls()).not.toContain("https://www.tomorrowstechai.com/blog/second");

    getListedArticles.mockResolvedValue([article("second"), article("first")]);
    const now = await urls();
    expect(now).toContain("https://www.tomorrowstechai.com/blog/second");
    expect(now).toContain("https://www.tomorrowstechai.com/blog/category/industry-insights");
  });
});
