import { test, expect } from "@playwright/test";

test("homepage renders hello world", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Hello world")).toBeVisible();
});
