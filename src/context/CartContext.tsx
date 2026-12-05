import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { CartAddon, CartItem, CustomerOrderInfo } from '../types/cart';

const CART_STORAGE_KEY = 'loqma_burger_cart_v1';
const CUSTOMER_STORAGE_KEY = 'loqma_burger_customer_v1';

interface AddToCartPayload {
  itemId: string;
  name: string;
  variantId?: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  addons?: CartAddon[];
  notes?: string;
  isOfferBundle: boolean;
  eligibleForTwoSandwichPromo: boolean;
  image?: string;
}

interface CartContextValue {
  items: CartItem[];
  regularItems: CartItem[];
  offerItems: CartItem[];
  eligibleSandwichCount: number;
  freeMiniGiftCount: number;
  totalPiecesCount: number;
  subtotal: number;
  customerInfo: CustomerOrderInfo;
  setCustomerInfo: React.Dispatch<React.SetStateAction<CustomerOrderInfo>>;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  addToCart: (payload: AddToCartPayload) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const DEFAULT_CUSTOMER: CustomerOrderInfo = {
  name: '',
  phone: '',
  address: '',
  fulfillment: 'delivery',
  generalNotes: '',
};

const CartContext = createContext<CartContextValue | null>(null);

function makeItemKey(payload: AddToCartPayload): string {
  const addonKey = (payload.addons ?? [])
    .map((a) => a.id)
    .sort()
    .join(',');
  const noteKey = (payload.notes ?? '').trim();
  return `${payload.itemId}::${payload.variantId ?? 'single'}::${addonKey}::${noteKey}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [customerInfo, setCustomerInfo] = useState<CustomerOrderInfo>(() => {
    try {
      const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (!raw) return DEFAULT_CUSTOMER;
      return { ...DEFAULT_CUSTOMER, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_CUSTOMER;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customerInfo));
    } catch {
      // Ignore storage quota issues
    }
  }, [customerInfo]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const addToCart = (payload: AddToCartPayload) => {
    const key = makeItemKey(payload);
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + payload.quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          key,
          itemId: payload.itemId,
          name: payload.name,
          variantId: payload.variantId,
          variantLabel: payload.variantLabel,
          unitPrice: payload.unitPrice,
          quantity: payload.quantity,
          addons: payload.addons ?? [],
          notes: payload.notes?.trim() || undefined,
          isOfferBundle: payload.isOfferBundle,
          eligibleForTwoSandwichPromo: payload.eligibleForTwoSandwichPromo,
          image: payload.image,
        },
      ];
    });
    showToast(`تمت إضافة ${payload.name} للسلة`);
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  const derived = useMemo(() => {
    const regularItems = items.filter((i) => !i.isOfferBundle);
    const offerItems = items.filter((i) => i.isOfferBundle);

    const eligibleSandwichCount = items.reduce((sum, item) => {
      if (!item.eligibleForTwoSandwichPromo) return sum;
      if (item.isOfferBundle && !RESTAURANT_CONFIG.promo.allowCombineWithBundleOffers) {
        return sum;
      }
      return sum + item.quantity;
    }, 0);

    let freeMiniGiftCount = 0;
    if (RESTAURANT_CONFIG.promo.enabled && eligibleSandwichCount >= 2) {
      freeMiniGiftCount = RESTAURANT_CONFIG.promo.repeatGiftPerPair
        ? Math.floor(eligibleSandwichCount / 2)
        : 1;
    }

    const paidPiecesCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPiecesCount = paidPiecesCount + freeMiniGiftCount;

    const subtotal = items.reduce((sum, item) => {
      const addonsUnit = item.addons.reduce((aSum, a) => aSum + a.price, 0);
      return sum + (item.unitPrice + addonsUnit) * item.quantity;
    }, 0);

    return {
      regularItems,
      offerItems,
      eligibleSandwichCount,
      freeMiniGiftCount,
      totalPiecesCount,
      subtotal,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...derived,
        customerInfo,
        setCustomerInfo,
        isCartOpen,
        setIsCartOpen,
        toastMessage,
        showToast,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
