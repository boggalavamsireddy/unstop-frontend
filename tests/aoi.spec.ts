import { test, expect } from "@playwright/test";

test("app loads and shows the map container", async ({ page }) => {
  await page.goto("/");


  await expect(page.locator("body")).toBeVisible();


  await expect(page.locator(".leaflet-container")).toBeVisible();
});

test("user can type into the first text input", async ({ page }) => {
  await page.goto("/");


  const input = page.locator("input").first();

  await input.fill("Test AOI");
  await expect(input).toHaveValue("Test AOI");
});
