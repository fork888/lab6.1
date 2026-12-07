# Reflection Questions

## 1. How does TypeScript enforce type safety in this object-oriented program?

TypeScript helps me catch errors before I run the program by making sure I use the correct data types. For example, product names are strings and prices are numbers. If I accidentally assign the wrong type of value, TypeScript warns me, which helps make the code more reliable and easier to debug.

## 2. How did inheritance reduce code duplication for `PhysicalProduct` and `DigitalProduct`?

Inheritance allowed both `PhysicalProduct` and `DigitalProduct` to use the common properties and methods from the `Product` class. Instead of writing the same code multiple times, I only had to write it once in the parent class and then add the specific features needed for each product type. This made the code cleaner and easier to maintain.

## 3. What are the benefits of using encapsulation and access modifiers (`public`, `private`, `protected`) in this context?

Encapsulation helps keep the code organized by controlling how data is accessed and modified. Access modifiers such as `public`, `private`, and `protected` allow me to decide which properties and methods should be available outside the class and which should stay protected. This helps prevent accidental changes and makes the program easier to manage as it grows.

## 4. If you had to add a new type of product (e.g., a `SubscriptionProduct`), how would polymorphism make this extension straightforward?

Polymorphism would make adding a new product type much easier. I could create a new class called `SubscriptionProduct` that extends the `Product` class and provide its own version of the `getPriceWithTax()` method. Since the rest of the program already works with `Product` objects, the new product could be added with very few changes to the existing code.
