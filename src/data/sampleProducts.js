// Bundled sample catalog.
// The catalog starts from this array so it always has products to show, even when the
// live fakestoreapi.com request is slow, blocked or returns an empty list.
// Images are inline SVG data URIs, so they render with no network access at all.

const svgImage = (label, background) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">' +
    `<rect width="400" height="400" rx="24" fill="${background}"/>` +
    '<text x="200" y="200" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#1f2937" text-anchor="middle">' +
    `${label}` +
    '</text>' +
    '<text x="200" y="240" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#475569" text-anchor="middle">sample item</text>' +
    '</svg>'
  );

const sampleProducts = [
  {
    id: 1,
    title: 'Fjallraven Foldsack No. 1 Backpack',
    price: 109.95,
    originalPrice: 129.95,
    category: "men's clothing",
    image: svgImage('Backpack', '#dbeafe'),
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit T-Shirt',
    price: 22.3,
    originalPrice: 25.99,
    category: "men's clothing",
    image: svgImage('Slim Fit Tee', '#e0f2fe'),
  },
  {
    id: 3,
    title: 'Mens Cotton Jacket',
    price: 55.99,
    originalPrice: 65.0,
    category: "men's clothing",
    image: svgImage('Cotton Jacket', '#e2e8f0'),
  },
  {
    id: 4,
    title: 'Mens Casual Slim Fit Shirt',
    price: 15.99,
    originalPrice: 18.99,
    category: "men's clothing",
    image: svgImage('Casual Shirt', '#ede9fe'),
  },
  {
    id: 5,
    title: 'Solid Gold Petite Micropave Ring',
    price: 168.0,
    originalPrice: 199.0,
    category: "jewelery",
    image: svgImage('Gold Ring', '#fef3c7'),
  },
  {
    id: 6,
    title: 'White Gold Plated Princess Ring',
    price: 9.99,
    originalPrice: 12.5,
    category: "jewelery",
    image: svgImage('Princess Ring', '#fef9c3'),
  },
  {
    id: 7,
    title: 'Pierced Owl Rose Gold Hoop Earrings',
    price: 10.99,
    originalPrice: 14.0,
    category: "jewelery",
    image: svgImage('Hoop Earrings', '#fce7f3'),
  },
  {
    id: 8,
    title: 'John Hardy Chain Bracelet',
    price: 695.0,
    originalPrice: 780.0,
    category: "jewelery",
    image: svgImage('Chain Bracelet', '#f1f5f9'),
  },
  {
    id: 9,
    title: 'SanDisk SSD PLUS 1TB Internal SSD',
    price: 109.0,
    originalPrice: 129.0,
    category: "electronics",
    image: svgImage('1TB SSD', '#dcfce7'),
  },
  {
    id: 10,
    title: 'Silicon Power 256GB SSD 3D NAND',
    price: 109.0,
    originalPrice: 125.0,
    category: "electronics",
    image: svgImage('256GB SSD', '#d1fae5'),
  },
  {
    id: 11,
    title: 'WD 4TB Gaming Drive Portable',
    price: 114.0,
    originalPrice: 139.0,
    category: "electronics",
    image: svgImage('4TB Drive', '#ccfbf1'),
  },
  {
    id: 12,
    title: 'Acer SB220Q 21.5 inch Monitor',
    price: 599.0,
    originalPrice: 699.0,
    category: "electronics",
    image: svgImage('21.5 Monitor', '#e0e7ff'),
  },
  {
    id: 13,
    title: 'Samsung 49-Inch CHG90 Curved Monitor',
    price: 999.99,
    originalPrice: 1149.0,
    category: "electronics",
    image: svgImage('Curved Monitor', '#e5e7eb'),
  },
  {
    id: 14,
    title: 'Lock and Love Womens 3-in-1 Jacket',
    price: 56.99,
    originalPrice: 69.99,
    category: "women's clothing",
    image: svgImage('3-in-1 Jacket', '#fae8ff'),
  },
  {
    id: 15,
    title: 'Opna Womens Short Sleeve Moisture Tee',
    price: 7.95,
    originalPrice: 9.5,
    category: "women's clothing",
    image: svgImage('Moisture Tee', '#ffe4e6'),
  },
  {
    id: 16,
    title: 'Rain Jacket Women Windbreaker',
    price: 39.99,
    originalPrice: 49.99,
    category: "women's clothing",
    image: svgImage('Windbreaker', '#e0f2f1'),
  },
  {
    id: 17,
    title: 'BIYLACLESEN Womens Snowboard Jacket',
    price: 56.99,
    originalPrice: 64.99,
    category: "women's clothing",
    image: svgImage('Snow Jacket', '#ede9fe'),
  },
  {
    id: 18,
    title: 'MBJ Womens Solid Boat Neck Tee',
    price: 9.85,
    originalPrice: 12.0,
    category: "women's clothing",
    image: svgImage('Boat Neck Tee', '#fff7ed'),
  },
];

export default sampleProducts;
