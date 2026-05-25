// Example product data. Images use picsum seeded URLs (no API key needed).
// const img = (seed) => `https://picsum.photos/seed/${seed}/600/600`
const img = (seed) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/600/600`;

export const categories = [
  { name: "All", icon: "bi bi-grid" },
  { name: "Skincare", icon: "bi bi-droplet" },
  { name: "Makeup", icon: "bi bi-brush" },
  { name: "Fragrance", icon: "bi bi-flower1" },
  { name: "Haircare", icon: "bi bi-scissors" },
  { name: "Body", icon: "bi bi-heart" },
];

export const products = [
  {
    id: 1,
    name: "Rose Glow Serum",
    category: "Skincare",
    price: 38.0,
    rating: 4.8,
    image:
      "https://i.pinimg.com/736x/d7/15/8e/d7158ef81246e5b783cec9e376583ce3.jpg",
    description: "Hydrating rose-infused serum for a radiant, dewy finish.",
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    category: "Makeup",
    price: 22.0,
    rating: 4.6,
    image:
      "https://i.pinimg.com/736x/a6/07/0b/a6070ba8f32e00d22e799e634a8006af.jpg",
    description: "Long-wear matte lipstick with creamy, buttery feel.",
  },
  {
    id: 3,
    name: "Peony Eau de Parfum",
    category: "Fragrance",
    price: 64.0,
    rating: 4.9,
    image:
      "https://i.pinimg.com/736x/8f/96/05/8f9605880423d58dacf7b69f0445ab72.jpg",
    description: "Soft floral fragrance with notes of peony and musk.",
  },
  {
    id: 4,
    name: "Silk Repair Hair Mask",
    category: "Haircare",
    price: 28.0,
    rating: 4.5,
    image:
      "https://i.pinimg.com/736x/6b/87/73/6b8773241b0fa5c82f42668993a03ed9.jpg",
    description: "Deep conditioning mask for soft, silky strands.",
  },
  {
    id: 5,
    name: "Vanilla Body Butter",
    category: "Body",
    price: 18.0,
    rating: 4.7,
    image:
      "https://i.pinimg.com/1200x/1f/12/3a/1f123a82c9f5d05b110acf64919c72a6.jpg",
    description: "Rich body butter with warm vanilla and shea.",
  },
  {
    id: 6,
    name: "Hyaluronic Cloud Cream",
    category: "Skincare",
    price: 42.0,
    rating: 4.8,
    image:
      "https://i.pinimg.com/736x/e1/7c/ce/e17ccec96080c5d46dd237616aafbf38.jpg",
    description: "Lightweight cream with hyaluronic acid for plump skin.",
  },
  {
    id: 7,
    name: "Blush Compact — Peach",
    category: "Makeup",
    price: 26.0,
    rating: 4.4,
    image:
      "https://i.pinimg.com/736x/18/f8/3c/18f83cbdf5050760b05f889daf9ef259.jpg",
    description: "Silky powder blush with a soft pastel peach finish.",
  },
  {
    id: 8,
    name: "Citrus Bloom Mist",
    category: "Fragrance",
    price: 36.0,
    rating: 4.3,
    image:
      "https://i.pinimg.com/736x/65/41/d3/6541d39fb9f4cfef896978b56e75edf0.jpg",
    description: "Fresh citrus body mist for everyday wear.",
  },
  {
    id: 9,
    name: "Coconut Curl Cream",
    category: "Haircare",
    price: 24.0,
    rating: 4.6,
    image:
      "https://i.pinimg.com/1200x/ea/c1/39/eac1395d50c231d1a38e48c968783317.jpg",
    description: "Defines curls with weightless coconut hydration.",
  },
  {
    id: 10,
    name: "Lavender Bath Salts",
    category: "Body",
    price: 16.0,
    rating: 4.7,
    image:
      "https://i.pinimg.com/1200x/57/bd/2b/57bd2b1286834d8f2edc682b55f5c13e.jpg",
    description: "Calming lavender salts for a spa-like soak.",
  },
  {
    id: 11,
    name: "Glow Highlighter Drops",
    category: "Makeup",
    price: 30.0,
    rating: 4.5,
    image:
      "https://i.pinimg.com/1200x/df/be/4e/dfbe4e047884b99e15614d8096c84676.jpg",
    description: "Liquid highlighter for a luminous, lit-from-within glow.",
  },
  {
    id: 12,
    name: "Niacinamide Pore Toner",
    category: "Skincare",
    price: 22.0,
    rating: 4.6,
    image:
      "https://i.pinimg.com/1200x/15/f8/7c/15f87cede3cd1b33df3184daec9ff103.jpg",
    description: "Refines pores and balances skin tone.",
  },
];

export const findProduct = (id) =>
  products.find((p) => String(p.id) === String(id));
