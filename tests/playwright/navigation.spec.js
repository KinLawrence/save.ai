/**
 * Playwright — E2E Navigation Test
 * 
 * Framework:  Playwright (https://playwright.dev)
 * Run:        npx playwright test
 * 
 * Launches the TokenLean app in a real browser and tests
 * page-level navigation, content visibility, and the booking flow.
 * NOTE: Requires the app to be running on localhost:5173 (or similar).
 */

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';

test.describe('TokenLean — E2E Navigation (Playwright)', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
    });

    test('home page renders the hero headline', async ({ page }) => {
        const headline = page.locator('h1');
        await expect(headline).toContainText('Cut your AI bill');
    });

    test('navigating to Methods tab shows the methods grid', async ({ page }) => {
        await page.getByRole('button', { name: /methods/i }).first().click();
        await expect(page.locator('text=Where the savings come from')).toBeVisible();
    });

    test('navigating to Pricing tab shows all three tiers', async ({ page }) => {
        await page.getByRole('button', { name: /pricing/i }).first().click();
        await expect(page.locator('text=Token Audit')).toBeVisible();
        await expect(page.locator('text=Coaching')).toBeVisible();
        await expect(page.locator('text=Embedded Consulting')).toBeVisible();
    });

    test('Book a Call page shows the booking form', async ({ page }) => {
        await page.getByRole('button', { name: /book a call/i }).first().click();
        await expect(page.locator('text=Let\'s find your leaks')).toBeVisible();
        await expect(page.locator('input[placeholder="Jane Doe"]')).toBeVisible();
    });

    test('footer contains the tokenlean brand', async ({ page }) => {
        const footer = page.locator('footer');
        await expect(footer).toContainText('tokenlean');
    });
});
