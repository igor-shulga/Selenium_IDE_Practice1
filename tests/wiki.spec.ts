import { test, expect } from '@playwright/test';

/**
 * Wiki Test - Migrated from Selenium IDE
 * This test searches Google for "wiki", navigates to Wikipedia,
 * and then searches for "тестирование" (testing in Russian)
 */
test.describe('Wikipedia Search Test', () => {
  test('should search Google and navigate to Wikipedia', async ({ page }) => {
    // Set a longer timeout for navigation as Google can be slow
    test.setTimeout(60000);

    // Navigate to Google
    await page.goto('https://www.google.com/');

    // Accept cookies if the dialog appears (Google often shows this)
    try {
      await page.getByRole('button', { name: /accept all|agree|i agree/i }).click({ timeout: 5000 });
    } catch (e) {
      // Cookie dialog might not appear, continue with test
    }

    // Wait for search input and enter "wiki"
    const searchInput = page.locator('textarea[name="q"], input[name="q"]').first();
    await searchInput.waitFor({ state: 'visible' });
    await searchInput.clear();
    await searchInput.fill('wiki');

    // Submit the search
    await searchInput.press('Enter');

    // Click on Wikipedia link
    // Using a more flexible locator that works with different language versions
    await page.getByRole('link', { name: /википедия|wikipedia/i }).first().click();

    // Wait for Wikipedia to load
    await page.waitForLoadState('networkidle');

    // Search for "тестирование" on Wikipedia
    const wikiSearchInput = page.locator('#searchInput');
    await wikiSearchInput.waitFor({ state: 'visible' });
    await wikiSearchInput.clear();
    await wikiSearchInput.fill('тестирование');

    // Click the search button
    const searchButton = page.locator('#searchButton');
    await searchButton.click();

    // Verify we're on the results page
    await expect(page).toHaveURL(/wikipedia\.org/);
  });

  test('alternative: direct Wikipedia search', async ({ page }) => {
    // Alternative approach - directly navigate to Wikipedia
    // This is more reliable and faster than going through Google
    test.setTimeout(30000);

    // Navigate directly to Russian Wikipedia
    await page.goto('https://ru.wikipedia.org/');

    // Search for "тестирование"
    const searchInput = page.locator('#searchInput');
    await searchInput.waitFor({ state: 'visible' });
    await searchInput.fill('тестирование');

    // Click the search button
    const searchButton = page.locator('#searchButton');
    await searchButton.click();

    // Wait for the page to load
    await page.waitForLoadState('networkidle');

    // Verify we're on the testing page
    await expect(page).toHaveURL(/тестирование/);
  });
});
