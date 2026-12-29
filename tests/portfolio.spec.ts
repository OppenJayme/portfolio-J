import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const slugs = [
  "wwtt-reporting-automation",
  "adventure-works-sales",
  "manufacturing-downtime",
  "la-crime-demographics",
  "layoffs-data-cleaning",
  "ecommerce-customer-insights",
  "pizza-sales-analysis",
  "biosphere-museum-system",
];

test("homepage presents work, working images, honest links, and an accessible layout", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Ivan Jayme.*Data Analyst/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Ivan Jayme",
  );
  for (const slug of slugs)
    await expect(
      page.locator(`main a[href='/work/${slug}']`).first(),
    ).toBeAttached();
  await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "href",
    "/Kyer_Ivan_Jayme_CV.pdf",
  );
  await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "download",
    "",
  );
  await expect(
    page.getByRole("img", { name: "Ivan Jayme", exact: true }),
  ).toBeAttached();
  await expect(
    page.getByText("Expected graduation: January 2027", { exact: true }),
  ).toBeVisible();
  for (const brand of ["Lexmark", "University of San Carlos", "DataCamp"]) {
    await expect(
      page.getByRole("img", { name: brand, exact: true }),
    ).toBeAttached();
  }
  await expect(page.locator("a[href='#'], a[href*='onlinejobs']")).toHaveCount(
    0,
  );
  await page.locator("#about").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  for (const img of await page.locator("main img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveJSProperty("complete", true);
    expect(
      await img.evaluate((element: HTMLImageElement) => element.naturalWidth),
    ).toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(scan.violations).toEqual([]);
  expect(errors).toEqual([]);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: testInfo.outputPath("homepage.png"),
    fullPage: true,
  });
});

test("the reporting comparison responds to clicks and keyboard input", async ({
  page,
}) => {
  await page.goto("/work/wwtt-reporting-automation");
  const before = page.getByRole("button", { name: "Before automation" });
  const after = page.getByRole("button", { name: "With Power Query" });
  await expect(after).toHaveAttribute("aria-pressed", "true");
  await before.click();
  await expect(before).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".sheet-number")).toHaveText("180min");
  await after.focus();
  await page.keyboard.press("Enter");
  await expect(after).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".sheet-number")).toHaveText("5min");
});

test("navigation reaches work and the skip link works from the keyboard", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  if (testInfo.project.name === "mobile") {
    await page.locator(".mobile-nav summary").click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Work", exact: true })
      .click();
    await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open");
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Work", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/#work$/);
  await page.getByRole("link", { name: "Read the case study" }).click();
  await expect(page).toHaveURL(/\/work\/wwtt-reporting-automation$/);
});

for (const slug of slugs) {
  test(`${slug} renders a complete accessible case study`, async ({ page }) => {
    const response = await page.goto(`/work/${slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    for (const name of [
      "The problem",
      "The process",
      "What the work shows",
      "The outcome",
      "Context & limitations",
    ]) {
      await expect(
        page.getByRole("heading", { name, exact: true }),
      ).toBeVisible();
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
    await expect(page.locator(".next-project")).toHaveAttribute(
      "href",
      /^\/work\//,
    );
  });
}

test("dashboard enlargement traps focus and closes with Escape", async ({
  page,
}) => {
  await page.goto("/work/adventure-works-sales");
  const trigger = page.getByRole("button", { name: "Enlarge project image" });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: "Project image" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Close image" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("missing pages return a helpful 404", async ({ page }) => {
  const response = await page.goto("/work/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("link", { name: "Back to the portfolio" }),
  ).toHaveAttribute("href", "/");
});

test("narrow screens and reduced motion remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", ...slugs.map((slug) => `/work/${slug}`)]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    ).toBe(true);
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
    ).toBe("auto");
  }
});

test("contact calls to action reach working contact choices and BioSphere opens the public site", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.locator(".mobile-nav summary").click();
    await page.getByRole("link", { name: "Contact", exact: true }).click();
  } else {
    await page.getByRole("link", { name: "Email me" }).click();
  }
  await expect(page).toHaveURL(/#contact$/);
  await expect(
    page.getByRole("link", { name: "Write in Gmail" }),
  ).toHaveAttribute("href", /mail\.google\.com.*jaymekyerivan%40gmail\.com/);
  await expect(
    page.getByRole("link", { name: "Connect on LinkedIn" }),
  ).toHaveAttribute("href", /linkedin\.com/);
  await expect(
    page.locator("main a[href='/work/biosphere-museum-system']"),
  ).toBeAttached();
  if (testInfo.project.name === "desktop") {
    await page.goto("/work/adventure-works-sales");
    await page.getByRole("link", { name: "Email me" }).click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  }
});
