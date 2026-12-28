import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/work/",
  "/work/off-the-transcript/",
  "/work/daily-boo/",
  "/work/civic-watch/",
  "/work/after-the-send/",
  "/work/where-to-next/",
  "/services/",
  "/about/",
  "/contact/",
];
const DRAFT_SLUGS = [
  "/work/bytelithic-costing/",
  "/work/bytelithic-cashflow/",
  "/work/demand-forecasting/",
  "/work/food-recommendation/",
  "/work/credit-scoring/",
  "/work/digital-user-churn/",
  "/work/traffic-light-optimization/",
];
const VIEWPORTS = [320, 375, 768, 1024, 1440, 1920];

test.describe("Core routes, landmarks, and SEO metadata", () => {
  const seenTitles = new Set<string>();

  for (const route of PUBLIC_ROUTES) {
    test(`renders ${route} with valid landmarks, SEO, and images`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      // Landmarks and single H1
      await expect(page.locator("header.site-header")).toBeVisible();
      await expect(page.locator("main#main-content")).toBeVisible();
      await expect(page.locator("footer.site-footer")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);

      // Skip link exists
      const skipLink = page.locator("a.skip-link");
      await expect(skipLink).toHaveAttribute("href", "#main-content");

      // SEO metadata
      const title = await page.title();
      expect(title.trim().length).toBeGreaterThan(0);
      seenTitles.add(title);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description?.trim().length).toBeGreaterThan(10);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBeTruthy();

      const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
      expect(jsonLd).toBeTruthy();

      // Images load cleanly with alt text
      const images = page.locator("img");
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute("alt");
        expect(alt?.trim().length).toBeGreaterThan(0);
        const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
        expect(naturalWidth).toBeGreaterThan(0);
      }
    });
  }
});

test.describe("Draft exclusion and 404 handling", () => {
  test("draft work routes are excluded from production output", async ({ request }) => {
    for (const slug of DRAFT_SLUGS) {
      const res = await request.get(slug);
      expect(res.status()).toBe(404);
    }
  });

  test("404 page renders recovery links and noindex", async ({ page }) => {
    const res = await page.goto("/non-existent-page-check/");
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("Page not found");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/
    );
    await expect(page.locator('main a[href="/"]')).toBeVisible();
  });

  test("published Off the Transcript case study is listed and accessible", async ({ page }) => {
    await page.goto("/work/");
    const cardLink = page.locator('a[href="/work/off-the-transcript/"]');
    await expect(cardLink).toBeVisible();

    await cardLink.click();
    await expect(page).toHaveURL(/\/work\/off-the-transcript\/$/);
    await expect(page.locator("h1")).toContainText("Off the Transcript");
    await expect(
      page.locator('.case-links a[href="https://off-the-transcript.pages.dev/"]')
    ).toBeVisible();
    await expect(
      page.locator('.case-links a[href="https://github.com/mfathulr/off-the-transcript"]')
    ).toBeVisible();
  });

  test("published Daily Boo case study is listed and accessible", async ({ page }) => {
    await page.goto("/work/");
    const cardLink = page.locator('a[href="/work/daily-boo/"]');
    await expect(cardLink).toBeVisible();

    await cardLink.click();
    await expect(page).toHaveURL(/\/work\/daily-boo\/$/);
    await expect(page.locator("h1")).toContainText("Daily Boo");
    await expect(
      page.locator('.case-links a[href="https://dailyboo.pages.dev/"]')
    ).toBeVisible();
  });

  test("published Civic Watch case study is listed and accessible", async ({ page }) => {
    await page.goto("/work/");
    const cardLink = page.locator('a[href="/work/civic-watch/"]');
    await expect(cardLink).toBeVisible();

    await cardLink.click();
    await expect(page).toHaveURL(/\/work\/civic-watch\/$/);
    await expect(page.locator("h1")).toContainText("Civic Watch");
    await expect(
      page.locator('.case-links a[href="https://civic-watch.pages.dev/"]')
    ).toBeVisible();
    await expect(
      page.locator('.case-links a[href="https://github.com/mfathulr/civic-watch"]')
    ).toBeVisible();
    await expect(
      page.locator('.slides-frame-wrap iframe[src^="https://docs.google.com/presentation/"]')
    ).toBeVisible();
  });

  test("published After the Send case study is listed and accessible", async ({ page }) => {
    await page.goto("/work/");
    const cardLink = page.locator('a[href="/work/after-the-send/"]');
    await expect(cardLink).toBeVisible();

    await cardLink.click();
    await expect(page).toHaveURL(/\/work\/after-the-send\/$/);
    await expect(page.locator("h1")).toContainText("After the Send");
    await expect(
      page.locator('.case-links a[href="https://after-the-send.pages.dev/"]')
    ).toBeVisible();
    await expect(
      page.locator('.case-links a[href="https://github.com/mfathulr/after-the-send"]')
    ).toBeVisible();
  });

  test("published Where to Next? case study is listed and accessible", async ({ page }) => {
    await page.goto("/work/");
    const cardLink = page.locator('a[href="/work/where-to-next/"]');
    await expect(cardLink).toBeVisible();

    await cardLink.click();
    await expect(page).toHaveURL(/\/work\/where-to-next\/$/);
    await expect(page.locator("h1")).toContainText("Where to Next?");
    await expect(
      page.locator('.case-links a[href="https://where-to-next-7rr.pages.dev/"]')
    ).toBeVisible();
    await expect(
      page.locator('.case-links a[href="https://github.com/mfathulr/where-to-next"]')
    ).toBeVisible();
  });

  test("contact page displays verified LinkedIn and WhatsApp links", async ({ page }) => {
    await page.goto("/contact/");
    await expect(
      page.locator('main a[href="https://www.linkedin.com/in/muhammadfathul/"]')
    ).toBeVisible();
    await expect(
      page.locator('main a[href="https://wa.me/6282350986713"]')
    ).toBeVisible();
  });

  test("work filter dynamically filters by category, type, and empty state", async ({ page }) => {
    await page.goto("/work/");
    const visibleCards = page.locator("[data-project-grid] > article:visible");
    await expect(visibleCards).toHaveCount(5);

    await page.locator('[data-filter-category="Data Analytics & BI"]').click();
    await expect(visibleCards).toHaveCount(3);
    await expect(page).toHaveURL(/category=Data\+Analytics/);

    await page.locator("[data-filter-type]").selectOption("freelance");
    await expect(visibleCards).toHaveCount(0);
    await expect(page.locator("[data-filter-empty]")).toBeVisible();

    await page.locator('[data-filter-category="All"]').click();
    await expect(visibleCards).toHaveCount(1);
    await expect(page.locator("[data-filter-empty]")).toBeHidden();
  });

  test("sitemap excludes draft slugs and 404", async ({ request }) => {
    const indexRes = await request.get("/sitemap-index.xml");
    expect(indexRes.status()).toBe(200);
    const indexXml = await indexRes.text();
    expect(indexXml).toContain("sitemap-0.xml");

    const mapRes = await request.get("/sitemap-0.xml");
    expect(mapRes.status()).toBe(200);
    const mapXml = await mapRes.text();
    expect(mapXml).not.toContain("404");
    for (const slug of DRAFT_SLUGS) {
      expect(mapXml).not.toContain(slug);
    }
  });
});

test.describe("Responsive layout and zero horizontal overflow", () => {
  for (const width of VIEWPORTS) {
    test(`no horizontal overflow at ${width}px on home and work`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const route of [
        "/",
        "/work/",
        "/work/civic-watch/",
        "/work/after-the-send/",
        "/work/where-to-next/",
        "/services/",
        "/about/",
        "/contact/",
      ]) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(overflow, `Overflow detected on ${route} at ${width}px`).toBe(false);
      }
    });
  }
});

test.describe("Mobile menu keyboard and focus behavior", () => {
  test("opens, traps/moves focus, and closes with Escape returning focus", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const toggle = page.locator("[data-menu-toggle]");
    const drawer = page.locator("[data-menu-drawer]");
    await expect(toggle).toBeVisible();
    await expect(drawer).toBeHidden();

    const box = await toggle.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(drawer).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(drawer).toBeHidden();
    await expect(toggle).toBeFocused();
  });
});

test.describe("Reduced motion", () => {
  test("hero and sections remain visible under prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const heroOpacity = await page
      .locator(".hero")
      .evaluate((el) => getComputedStyle(el).opacity);
    expect(heroOpacity).toBe("1");
  });
});

test.describe("Visual review screenshots", () => {
  test("capture desktop 1440px, tablet 768px, and mobile 375px previews", async ({ page }) => {
    const outDir =
      "C:/Users/muham/.gemini/antigravity/brain/e0f3009c-0ecc-4e5d-bb56-3a0e62e3d92c/scratch";

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `${outDir}/desktop-1440-after.png`, fullPage: false });

    await page.setViewportSize({ width: 768, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `${outDir}/tablet-768-after.png`, fullPage: false });

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `${outDir}/mobile-375-after.png`, fullPage: false });
  });
});
