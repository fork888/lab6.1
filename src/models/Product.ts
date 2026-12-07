export interface DiscountableProduct {
  applyDiscount(discountPercent: number): void;
}

export abstract class Product {
  private currentPrice: number;

  constructor(
    public readonly sku: string,
    public readonly name: string,
    price: number,
  ) {
    if (!Number.isFinite(price) || price < 0) {
      throw new RangeError("Price must be a non-negative number.");
    }

    this.currentPrice = price;
  }

  get price(): number {
    return this.currentPrice;
  }

  displayDetails(): string {
    return `SKU: ${this.sku} | Name: ${this.name} | Price: $${this.price.toFixed(2)}`;
  }

  protected updatePrice(newPrice: number): void {
    if (!Number.isFinite(newPrice) || newPrice < 0) {
      throw new RangeError("Price must be a non-negative number.");
    }

    this.currentPrice = newPrice;
  }

  getPriceWithTax(): number {
    return this.price * 1.1;
  }
}
