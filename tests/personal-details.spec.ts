import { test, expect } from "@playwright/test";

test("the CV downloads as a PDF and BioSphere credits the assigned contribution", async ({
  page,
  request,
}) => {
  const response = await request.get("/Kyer_Ivan_Jayme_CV.pdf");
  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.goto("/work/biosphere-museum-system");
  await expect(
    page.getByRole("link", { name: "Visit public website" }),
  ).toHaveAttribute("href", "https://biosphere.dcism.org/");
  await expect(
    page.getByRole("heading", {
      name: "Keep limited offline work recoverable",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Work within an explicit team allocation",
    }),
  ).toBeVisible();
  await expect(page.locator("#context")).toContainText("not a solo project");
  await expect(page.locator("#context")).toContainText(
    "Curator features remain protected",
  );
});
