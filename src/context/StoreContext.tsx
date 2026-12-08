import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { products } from '../data/products';
import type { Product } from '../data/products';

export interface CartLine {
  key: string;
  productId: string;
  size: string;
  flavour: string;
  qty: number;
}

interface StoreContextValue {
  cart: CartLine[];
  wishlist: string[];
  bagOpen: boolean;
  toast: string | null;
  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addToCart: (product: Product, size: string, flavour: string, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setBagOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  linePrice: (line: CartLine) => number;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = 'att-store-v1';
const FREE_DELIVERY_AT = 2500;

function readStorage(): { cart: CartLine[]; wishlist: string[] } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cart: [], wishlist: [] };
    const parsed = JSON.parse(raw);
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    };
  } catch {
    return { cart: [], wishlist: [] };
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const initial = useRef(readStorage());
  const [cart, setCart] = useState<CartLine[]>(initial.current.cart);
  const [wishlist, setWishlist] = useState<string[]>(initial.current.wishlist);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }));
  }, [cart, wishlist]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const addToCart = useCallback(
    (product: Product, size: string, flavour: string, qty = 1) => {
      const key = `${product.id}|${size}|${flavour}`;
      setCart((prev) => {
        const existing = prev.find((line) => line.key === key);
        if (existing) {
          return prev.map((line) =>
            line.key === key ? { ...line, qty: Math.min(line.qty + qty, 20) } : line,
          );
        }
        return [...prev, { key, productId: product.id, size, flavour, qty }];
      });
      setBagOpen(true);
    },
    [],
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, qty: Math.max(1, Math.min(qty, 20)) } : line))
        .filter((line) => line.qty > 0),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((line) => line.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        if (prev.includes(productId)) {
          showToast('Removed from your wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to your wishlist');
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const linePrice = useCallback((line: CartLine) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return 0;
    const size = product.sizes.find((s) => s.label === line.size) ?? product.sizes[0];
    const flavour = product.flavours.find((f) => f.name === line.flavour);
    return size.price + (flavour?.delta ?? 0);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((sum, line) => sum + linePrice(line) * line.qty, 0),
    [cart, linePrice],
  );
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : 149;
  const total = subtotal + deliveryFee;

  const value: StoreContextValue = {
    cart,
    wishlist,
    bagOpen,
    toast,
    cartCount,
    subtotal,
    deliveryFee,
    total,
    addToCart,
    updateQty,
    removeLine,
    clearCart,
    toggleWishlist,
    isWishlisted,
    setBagOpen,
    showToast,
    linePrice,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export { FREE_DELIVERY_AT };
