import { SEED_PRODUCTS } from '../data/seedData';

const STORAGE_KEY = 'tcs_products_v1';

function readProductsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PRODUCTS));
      return [...SEED_PRODUCTS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED_PRODUCTS];
  } catch {
    return [...SEED_PRODUCTS];
  }
}

function writeProductsToStorage(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export const productService = {
  async getAll() {
    // Stage 2 Supabase:
    // const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    return readProductsFromStorage();
  },

  async getById(id) {
    const products = readProductsFromStorage();
    return products.find((p) => p.id === id) || null;
  },

  async create(productInput) {
    const products = readProductsFromStorage();
    const newProduct = {
      ...productInput,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newProduct, ...products];
    writeProductsToStorage(updated);
    return newProduct;
  },

  async update(id, patch) {
    const products = readProductsFromStorage();
    const updated = products.map((p) => (p.id === id ? { ...p, ...patch } : p));
    writeProductsToStorage(updated);
    return updated.find((p) => p.id === id) || null;
  },

  async remove(id) {
    const products = readProductsFromStorage();
    const updated = products.filter((p) => p.id !== id);
    writeProductsToStorage(updated);
    return true;
  },

  async resetDemoCatalog() {
    writeProductsToStorage(SEED_PRODUCTS);
    return [...SEED_PRODUCTS];
  },
};
