import { expect, type Locator, type Page } from '@playwright/test';

export interface CartItemData {
  name: string;
  price: number;
  quantity: number;
}

export class CartPage {
  private readonly page: Page;
  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*cart\.html/);
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  async getCartItems(): Promise<CartItemData[]> {
    const count = await this.cartItems.count();
    const items: CartItemData[] = [];

    for (let i = 0; i < count; i++) {
      const row = this.cartItems.nth(i);
      const name =
        (await row.locator('[data-test="inventory-item-name"]').textContent())?.trim() ?? '';
      const priceText =
        (await row.locator('[data-test="inventory-item-price"]').textContent())?.trim() ?? '0';
      const qtyText = (await row.locator('[data-test="item-quantity"]').textContent())?.trim() ?? '0';

      items.push({
        name,
        price: parseFloat(priceText.replace('$', '').trim()),
        quantity: parseInt(qtyText, 10),
      });
    }

    return items;
  }

  async removeItemByName(productName: string): Promise<void> {
    const item = this.cartItems.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', {
        hasText: productName,
      }),
    });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async expectItemCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }
}