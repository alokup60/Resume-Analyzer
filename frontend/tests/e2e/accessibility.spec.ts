import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const theme of ["light", "dark"] as const) {
  test(`meets WCAG 2.2 AA accessibility and contrast in ${theme} theme`, async ({ page }) => {
    await page.goto("/");

    if (theme === "dark") {
      await page.evaluate(() => {
        document.documentElement.setAttribute("data-theme", "dark");
      });
    }

    const cta = page.getByRole("button", { name: "Start Analysis" });
    await expect(cta).toBeVisible();
    await expect(cta).toBeEnabled();

    await page.keyboard.press("Tab");
    await expect(cta).toBeFocused();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
