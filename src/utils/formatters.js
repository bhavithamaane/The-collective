export const CATEGORIES = [
  'T-shirts',
  'Shirts',
  'Jeans',
  'Trousers',
  'Jackets',
];

export const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCT_STATUSES = ['Active', 'Draft', 'Out of Stock'];

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const PRESET_COLOURS = [
  { name: 'Obsidian Black', hex: '#141414' },
  { name: 'Warm Sand', hex: '#D6C7B2' },
  { name: 'Ivory Ecru', hex: '#F3EFE6' },
  { name: 'Charcoal Slate', hex: '#383A3E' },
  { name: 'Camel Beige', hex: '#B89B78' },
  { name: 'Raw Indigo', hex: '#232D3F' },
  { name: 'Espresso', hex: '#3E2F28' },
  { name: 'Chalk White', hex: '#FAFAFA' },
];

export function formatPrice(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function getDiscountPercent(originalPrice, sellingPrice) {
  if (!originalPrice || originalPrice <= sellingPrice) return 0;
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}

export function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
