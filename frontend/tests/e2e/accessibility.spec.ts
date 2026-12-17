import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const theme of ["light", "dark"] as const) {
  test(`meets WCAG 2.2 AA accessibility and contrast in ${theme} theme`, async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Resume Analyzer/i);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /skill gaps/i,
    );

    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("banner").getByRole("link", { name: /resume analyzer/i }),
    ).toBeFocused();

    if (theme === "dark") {
      await page.getByRole("button", { name: "Switch to dark mode" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    }

    const getStarted = page.getByRole("banner").getByRole("link", { name: "Get started" });
    const analyzeCta = page.getByRole("link", { name: /analyze resume/i });
    const featuresHeading = page.getByRole("heading", {
      level: 2,
      name: "Everything You Need to Bridge Skill Gaps",
    });
    const howItWorksHeading = page.getByRole("heading", {
      level: 2,
      name: "From Resume to Roadmap in Three Steps",
    });
    const creatorHeading = page.getByRole("heading", { level: 2, name: "Meet the Creator" });
    const pricingHeading = page.getByRole("heading", { level: 2, name: "Choose Your Plan" });
    const faqHeading = page.getByRole("heading", { level: 2, name: "Questions & Answers" });
    const footer = page.getByRole("contentinfo");
    await expect(getStarted).toBeVisible();
    await expect(analyzeCta).toBeVisible();
    await expect(featuresHeading).toBeVisible();
    await expect(howItWorksHeading).toBeVisible();
    await expect(creatorHeading).toBeVisible();
    await expect(pricingHeading).toBeVisible();
    await expect(faqHeading).toBeVisible();
    await expect(footer).toBeVisible();

    const firstFaq = page.getByRole("button", {
      name: "How does Resume Analyzer match my resume to a target role?",
    });
    await firstFaq.click();
    await expect(firstFaq).toHaveAttribute("aria-expanded", "true");

    await page.evaluate(() => window.scrollTo(0, 600));
    const backToTop = page.getByRole("button", { name: "Back to top" });
    await expect(backToTop).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);

    await backToTop.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test(`workspace dashboard & nested breadcrumb meet WCAG 2.2 AA in ${theme} theme`, async ({
    page,
  }) => {
    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          user: {
            id: "user-1",
            name: "Alok Raj Singh",
            email: "alok@example.com",
            providers: ["email"],
          },
        }),
      }),
    );

    await page.goto("/dashboard");

    if (theme === "dark") {
      await page.getByRole("button", { name: "Switch to dark mode" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    }

    await expect(page.getByRole("heading", { level: 1, name: "Dashboard" })).toBeVisible();
    await expect(page.getByText("Showing 5 of 12 analyses")).toBeVisible();

    await page.getByRole("button", { name: "Collapse sidebar" }).click();
    await expect(page.getByRole("button", { name: "Expand sidebar" })).toBeVisible();

    const dashboardResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(dashboardResults.violations).toEqual([]);

    // Navigate to nested route and verify above-page breadcrumb + accessibility
    await page.getByRole("button", { name: /new resume analysis/i }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Start a Resume Analysis" }),
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toHaveCount(1);
    await expect(
      page.getByRole("navigation", { name: "Breadcrumb" }).getByText("New Analysis"),
    ).toBeVisible();

    const nestedResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(nestedResults.violations).toEqual([]);
  });
}
