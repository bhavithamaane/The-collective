/**
 * Auth Service Adapter (Customer & Admin separated)
 * Stage 2: Connect to supabase.auth.signInWithPassword / signUp / signOut
 * and enforce Admin role via Supabase RLS & profiles table.
 */

const CUSTOMER_SESSION_KEY = 'tcs_customer_session_v1';
const CUSTOMER_USERS_KEY = 'tcs_customer_users_v1';
const ADMIN_SESSION_KEY = 'tcs_admin_session_v1';

const DEFAULT_CUSTOMERS = [
  {
    id: 'cust-demo-1',
    name: 'Aarav Mehta',
    email: 'aarav@collective.demo',
    password: 'password123',
    phone: '+91 98201 44120',
  },
];

function getStoredCustomers() {
  try {
    const raw = localStorage.getItem(CUSTOMER_USERS_KEY);
    if (!raw) {
      localStorage.setItem(CUSTOMER_USERS_KEY, JSON.stringify(DEFAULT_CUSTOMERS));
      return [...DEFAULT_CUSTOMERS];
    }
    return JSON.parse(raw);
  } catch {
    return [...DEFAULT_CUSTOMERS];
  }
}

export const authService = {
  getCustomerSession() {
    try {
      const raw = localStorage.getItem(CUSTOMER_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async loginCustomer({ email, password }) {
    const users = getStoredCustomers();
    const match = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!match) {
      throw new Error('Invalid email or password. Try aarav@collective.demo / password123');
    }
    const session = { id: match.id, name: match.name, email: match.email, phone: match.phone || '' };
    localStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async registerCustomer({ name, email, password, phone }) {
    const users = getStoredCustomers();
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: `cust-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: phone?.trim() || '',
    };
    localStorage.setItem(CUSTOMER_USERS_KEY, JSON.stringify([...users, newUser]));
    const session = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone };
    localStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify(session));
    return session;
  },

  logoutCustomer() {
    localStorage.removeItem(CUSTOMER_SESSION_KEY);
  },

  getAdminSession() {
    try {
      const raw = localStorage.getItem(ADMIN_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async loginAdmin({ email, password }) {
    // Stage 2: Authenticate via Supabase Auth and verify `admin` role in profiles/claims
    const validEmail = email.trim().toLowerCase() === 'admin@collectiveshop.com';
    const validPass = password === 'collective-admin-2026';
    if (!validEmail || !validPass) {
      throw new Error('Invalid administrator credentials.');
    }
    const session = {
      id: 'admin-1',
      name: 'Studio Director',
      email: 'admin@collectiveshop.com',
      role: 'admin',
    };
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    return session;
  },

  logoutAdmin() {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  },
};
