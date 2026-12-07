import { DigitalProduct } from "./models/DigitalProduct";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { Product } from "./models/Product";
import { sortProducts } from "./utils/productSorter";
import { calculateTax } from "./utils/taxCalculator";

interface InventoryItem {
  product: Product;
  quantity: number;
}

const inventory: InventoryItem[] = [
  {
    product: new PhysicalProduct("PH-100", "Laptop", 999.99, 2.5),
    quantity: 5,
  },
  {
    product: new PhysicalProduct("PH-200", "T-shirt", 24.99, 0.3),
    quantity: 2,
  },
  {
    product: new DigitalProduct("DG-100", "TypeScript e-book", 19.99, 12),
    quantity: 1,
  },
];

for (const item of inventory) {
  if (item.product instanceof PhysicalProduct) {
    const discountApplied = item.product.applyBulkDiscount(item.quantity);

    if (discountApplied) {
      console.log(
        `Bulk discount applied to ${item.product.name} (${item.quantity} units).`,
      );
    }
  }
}

const products = inventory.map((item) => item.product);

console.log("\nProducts sorted by name:");
console.log(
  sortProducts(products, "name").map((product) => product.name).join(", "),
);

console.log("\nInventory sorted by price:");
for (const product of sortProducts(products, "price")) {
  console.log(product.displayDetails());
  console.log(`Price with tax: $${calculateTax(product).toFixed(2)}\n`);
}