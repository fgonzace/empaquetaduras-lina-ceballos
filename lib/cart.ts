import type { ProductVisualName, PublicProduct } from "@/lib/catalog-data";

export const CART_STORAGE_KEY = "empaquetaduras-cart";

export type CartItem = {
  slug: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sku: string;
  description: string;
  visual: ProductVisualName;
  quantity: number;
};

export type CheckoutItem = {
  slug: string;
  quantity: number;
};

export function productToCartItem(product: PublicProduct): CartItem {
  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    sku: product.sku,
    description: product.description,
    visual: product.visual,
    quantity: 1,
  };
}

export function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart:updated"));
}

export function clearCart() {
  window.localStorage.removeItem(CART_STORAGE_KEY);
  window.dispatchEvent(new Event("cart:updated"));
}

export function cartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function addProductToCart(product: PublicProduct) {
  const current = readCart();
  const existing = current.find((item) => item.slug === product.slug);

  if (existing) {
    existing.quantity = Math.min(existing.quantity + 1, product.stock);
  } else {
    current.push(productToCartItem(product));
  }

  writeCart(current);
}
