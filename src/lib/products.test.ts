import { describe, it, expect } from "vitest";
import { filterProducts, products } from "./products";
describe("filterProducts", () => {
  it("filters by category", () => { expect(filterProducts(products, { category: "Outerwear" }).every((p) => p.category === "Outerwear")).toBe(true); });
  it("filters by size", () => { expect(filterProducts(products, { size: "XS" }).every((p) => p.sizes.includes("XS"))).toBe(true); });
  it("sorts by price ascending", () => { const r = filterProducts(products, { sort: "price-asc" }); expect(r[0]!.price).toBe(48); });
});
