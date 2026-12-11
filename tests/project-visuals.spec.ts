import { test, expect } from "@playwright/test";

test("project previews show the available dashboards and retain analysis imagery", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".automation-evidence img")).toHaveAttribute(
    "src",
    /wwtt-dashboard-redacted/,
  );
  await expect(page.locator(".supporting-visual img")).toHaveCount(3);
  await expect(page.locator(".supporting-visual code")).toHaveCount(1);
  await page.evaluate(() => document.fonts.ready);
  const preview = page.locator(".supporting-projects > a").first();
  const visual = await preview.locator(".supporting-visual").boundingBox();
  const description = await preview.locator(":scope > span").nth(1).boundingBox();
  expect(visual).not.toBeNull();
  expect(description).not.toBeNull();
  if (page.viewportSize()!.width <= 620) {
    expect(description!.y).toBeGreaterThanOrEqual(visual!.y + visual!.height - 1);
  } else {
    expect(visual!.width).toBeLessThanOrEqual(180);
    expect(description!.width).toBeGreaterThan(visual!.width);
  }
  await page.goto("/work/wwtt-reporting-automation");
  await expect(page.locator(".image-open img")).toHaveAttribute(
    "src",
    /wwtt-dashboard-redacted/,
  );
  await expect(page.locator("figcaption").first()).toContainText(
    "Employee-name labels have been obscured",
  );
  await page.goto("/work/ecommerce-customer-insights");
  await expect(page.locator(".case-figure")).toHaveCount(2);
  await expect(page.locator(".image-open img").first()).toHaveAttribute(
    "src",
    /ecommerce-dashboard/,
  );
  await expect(page.locator(".case-gallery img").first()).toHaveAttribute(
    "src",
    /ecommerce-trends/,
  );
});
