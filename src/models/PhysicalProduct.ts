import { DiscountableProduct, Product } from "./Product";

export class PhysicalProduct extends Product implements DiscountableProduct {
  static readonly BULK_DISCOUNT_QUANTITY = 5;
  static readonly BULK_DISCOUNT_PERCENT = 10;

  constructor(
    sku: string,
    name: string,
    price: number,
    public readonly weight: number,
  ) {
    super(sku, name, price);
  }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  override displayDetails(): string {
    return `${super.displayDetails()} | Weight: ${this.formattedWeight}`;
  }

  override getPriceWithTax(): number {
    return this.price * 1.1;
  }

  applyDiscount(discountPercent: number): void {
    if (discountPercent < 0 || discountPercent > 100) {
      throw new RangeError("Discount must be between 0 and 100 percent.");
    }

    this.updatePrice(this.price * (1 - discountPercent / 100));
  }

  applyBulkDiscount(quantity: number): boolean {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new RangeError("Quantity must be a non-negative whole number.");
    }

    if (quantity < PhysicalProduct.BULK_DISCOUNT_QUANTITY) {
      return false;
    }

    this.applyDiscount(PhysicalProduct.BULK_DISCOUNT_PERCENT);
    return true;
  }
}