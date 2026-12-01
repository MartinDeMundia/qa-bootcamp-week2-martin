import { test, expect } from '@playwright/test';
import { ProductListPage } from '../pages/product-list.page';

test('shopper can filter products by category', async ({ page }) => {
    const productSearchPage = new ProductListPage(page);

    await productSearchPage.goto();

    await productSearchPage.filterByCategory('Hammer');

    const products = productSearchPage.productNames;

    await expect(products.first()).toBeVisible();
    expect(await products.count()).toBeGreaterThan(0);
});

//old code :

// import { test, expect } from '@playwright/test';

// test('shopper can filter products by category', async ({ page }) => {
//   // Use the baseURL configured in playwright.config.ts
//   await page.goto('/');

//   // Select the category.
//   // Confirm this locator against the actual website.
//   await page.getByRole('link', { name: 'Hand Tools' }).click();

//   // Reuse the existing product-name locator from ProductSearchPage.
//   const products = page.locator('[data-test="product-name"]');

//   // Confirm that products are displayed after filtering.
//   await expect(products.first()).toBeVisible();

//   // Confirm that the selected category is reflected in the URL.
//   // Replace this assertion with the actual URL pattern
//   // after inspecting the category filter behaviour.
//   await expect(page).toHaveURL(/category/);

//   // Confirm that at least one product is returned.
//   expect(await products.count()).toBeGreaterThan(0);
// });
