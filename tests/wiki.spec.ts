import { test, expect } from '@playwright/test';

/**
 * Wiki Test - Migrated from Selenium WebDriver (Java) to Playwright
 *
 * This test performs the following actions:
 * 1. Navigates to Google
 * 2. Searches for "wiki"
 * 3. Clicks on the Wikipedia link
 * 4. Searches for "тестирование" (testing in Russian) on Wikipedia
 */
test.describe('Wiki Test', () => {
  test('should search Google and navigate to Wikipedia', async ({ page }) => {
    // Navigate to Google
    await page.goto('https://www.google.com/');

    // Accept cookies if the dialog appears (common on Google)
    const acceptCookiesButton = page.getByRole('button', { name: /accept|agree|consent/i });
    if (await acceptCookiesButton.isVisible().catch(() => false)) {
      await acceptCookiesButton.click();
    }

    // Search for "wiki"
    const searchInput = page.locator('textarea[name="q"], input[name="q"]');
    await searchInput.fill('wiki');
    await searchInput.press('Enter');

    // Wait for search results and click on Wikipedia link
    // Note: The exact text may vary based on locale, so we use a flexible selector
    await page.waitForLoadState('networkidle');

    // Look for Wikipedia link - handling different possible text variations
    const wikipediaLink = page.locator('a:has-text("Wikipedia")').first();
    await wikipediaLink.click();

    // Wait for Wikipedia page to load
    await page.waitForLoadState('networkidle');

    // Verify we're on Wikipedia
    await expect(page).toHaveURL(/wikipedia\.org/);

    // Search for "тестирование" on Wikipedia
    const wikiSearchInput = page.locator('input[name="search"]');
    await wikiSearchInput.fill('тестирование');

    // Click the search button
    const searchButton = page.locator('button[type="submit"]').first();
    await searchButton.click();

    // Wait for the search results page
    await page.waitForLoadState('networkidle');

    // Verify we got to a page with the search term
    await expect(page.locator('h1, .mw-page-title-main')).toContainText(/тестирование/i);
  });
});
