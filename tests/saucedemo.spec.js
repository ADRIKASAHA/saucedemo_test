// @ts-check
const { test, expect } = require('@playwright/test');

test('User logs in, adds product to cart, verifies, and logs out', async ({ page }) => {
  //  login page
  await page.goto('https://www.saucedemo.com/');

  // Log in with valid credentials (demo creds: standard_user / secret_sauce)
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add one product to the cart ( Sauce Labs Backpack)
  const productName = await page.textContent('.inventory_item_name');
  await page.click('text=Add to cart');

  // Go to the cart
  await page.click('.shopping_cart_link');

  // Verify product name in the cart
  const cartProductName = await page.textContent('.inventory_item_name');
  expect(cartProductName).toBe(productName);

  // Log out
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');

  // Verify user is back on login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
