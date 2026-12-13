import { db } from "./db";
import { productTable, salesTable } from "./schema";

async function seed() {
  const products = await db
    .insert(productTable)
    .values([
    {
      name: "Wireless Mouse",
      category: "Accessories",
      price: 29.99,
      stock: 120,
    },
    {
      name: "Mechanical Keyboard",
      category: "Accessories",
      price: 89.99,
      stock: 75,
    },
    {
      name: "27-inch Monitor",
      category: "Displays",
      price: 249.99,
      stock: 40,
    },
    {
      name: "USB-C Hub",
      category: "Accessories",
      price: 59.99,
      stock: 90,
    },
    {
      name: "Laptop Stand",
      category: "Accessories",
      price: 39.99,
      stock: 65,
    },
    ])
    .returning({ id: productTable.id });

  await db.insert(salesTable).values([
  {
    productId: products[0].id,
    quantity: 2,
    unitPrice: 29.99,
    totalAmount: 59.98,
    customerName: "Aarav Sharma",
    saleDate: "2026-12-01",
    region: "North",
  },
  {
    productId: products[1].id,
    quantity: 1,
    unitPrice: 89.99,
    totalAmount: 89.99,
    customerName: "Priya Singh",
    saleDate: "2026-12-02",
    region: "West",
  },
  {
    productId: products[2].id,
    quantity: 1,
    unitPrice: 249.99,
    totalAmount: 249.99,
    customerName: "Rohan Mehta",
    saleDate: "2026-12-03",
    region: "South",
  },
  {
    productId: products[3].id,
    quantity: 3,
    unitPrice: 59.99,
    totalAmount: 179.97,
    customerName: "Neha Kapoor",
    saleDate: "2026-12-04",
    region: "East",
  },
  {
    productId: products[4].id,
    quantity: 2,
    unitPrice: 39.99,
    totalAmount: 79.98,
    customerName: "Vikram Rao",
    saleDate: "2026-12-05",
    region: "North",
  },
  {
    productId: products[0].id,
    quantity: 1,
    unitPrice: 29.99,
    totalAmount: 29.99,
    customerName: "Isha Nair",
    saleDate: "2026-12-06",
    region: "West",
  },
  {
    productId: products[2].id,
    quantity: 2,
    unitPrice: 249.99,
    totalAmount: 499.98,
    customerName: "Kabir Das",
    saleDate: "2026-12-07",
    region: "South",
  },
  {
    productId: products[1].id,
    quantity: 2,
    unitPrice: 89.99,
    totalAmount: 179.98,
    customerName: "Ananya Joshi",
    saleDate: "2026-12-08",
    region: "East",
  },
  ]);
}

seed().catch((error) => {
  console.error("Database seed failed:", error);
  process.exitCode = 1;
});