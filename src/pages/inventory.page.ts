import { expect, type Locator, type Page } from '@playwright/test';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export interface InventoryItemSummary {
  name: string;
  price: number;
}

export class InventoryPage {
  private readonly page: Page;
  private readonly pageTitle: Locator;
  private readonly sortSelect: Locator;
  private readonly inventoryItems: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;
  private readonly burgerMenuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    const texts = await this.inventoryItems
      .locator('[data-test="inventory-item-name"]')
      .allTextContents();
    return texts.map((name) => name.trim());
  }

  async getProductPrices(): Promise<number[]> {
    const texts = await this.inventoryItems
      .locator('[data-test="inventory-item-price"]')
      .allTextContents();
    return texts.map((price) => parseFloat(price.replace('$', '').trim()));
  }

  async addItemByName(productName: string): Promise<InventoryItemSummary> {
    const item = this.findItemByName(productName);
    const priceText = (await item.locator('[data-test="inventory-item-price"]').textContent()) ?? '0';
    await item.getByRole('button', { name: 'Add to cart' }).click();

    return {
      name: productName,
      price: parseFloat(priceText.replace('$', '').trim()),
    };
  }

  async removeItemByName(productName: string): Promise<void> {
    const item = this.findItemByName(productName);
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async expectCartCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async logout(): Promise<void> {
    await this.burgerMenuButton.click();
    await expect(this.logoutLink).toBeVisible();
    await this.logoutLink.click();
  }

  private findItemByName(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', {
        hasText: productName,
      }),
    });
  }
}