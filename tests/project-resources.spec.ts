import { test, expect } from "@playwright/test";

test("geographic exports and guided SQL are available without private repository access", async ({
  page,
  request,
}) => {
  await page.goto("/work/la-crime-demographics");
  const frames = page.locator(".map-gallery iframe");
  await expect(frames).toHaveCount(9);
  for (const frame of await frames.all()) {
    await expect(frame).toHaveAttribute("sandbox", "allow-scripts");
    const src = await frame.getAttribute("src");
    const response = await request.get(src!);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain("L.map(");
  }
  const sql = await request.get("/work/layoffs-cleaning-original.sql");
  expect(sql.status()).toBe(200);
  expect(await sql.text()).toContain("ROW_NUMBER()");
  await page.goto("/work/layoffs-data-cleaning");
  await expect(
    page.locator("main a[href*='github.com/OppenJayme/Data-Analyst-Bootcamp']"),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Review source file" }),
  ).toHaveAttribute("href", "/work/layoffs-cleaning-original.sql");
});
