import { Product } from "./Product";

export class DigitalProduct extends Product {
  constructor(
    sku: string,
    name: string,
    price: number,
    public readonly fileSize: number,
  ) {
    super(sku, name, price);
  }

  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  override displayDetails(): string {
    return `${super.displayDetails()} | File size: ${this.formattedFileSize}`;
  }

  override getPriceWithTax(): number {
    return this.price;
  }
}