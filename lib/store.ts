'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LocaleCode } from './i18n';
import type { PurityType } from './types';

export interface CartItem {
  key: string; // productId + purity + size + engraving
  productId: string;
  purity: PurityType;
  size?: string;
  engraving?: string;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface MockOrder {
  id: string;
  date: string;
  status: 'Confirmed' | 'In Assay & Packaging' | 'Delivered';
  paymentMethod: string;
  totalAmount: number;
  giftWrap: boolean;
  items: { productId: string; name: string; purity: PurityType; quantity: number; price: number }[];
  address: string;
}

interface SwarnikaStore {
  // Localization stub
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;

  // Cart state
  cart: CartItem[];
  giftWrap: boolean;
  giftMessage: string;
  couponCode: string;
  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, 'key' | 'quantity'>, quantity?: number) => void;
  updateCartQty: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  setGiftWrap: (enabled: boolean, message?: string) => void;
  setCouponCode: (code: string) => void;

  // Wishlist & Recently Viewed
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  recentlyViewed: string[];
  recordView: (productId: string) => void;

  // Bridal Trousseau checklist
  trousseauChecked: string[];
  toggleTrousseauItem: (itemId: string) => void;

  // Try-at-Home selected items (max 5)
  tryAtHomeSelection: string[];
  toggleTryAtHomeItem: (productId: string) => void;
  clearTryAtHomeSelection: () => void;

  // Account dummy state
  addresses: SavedAddress[];
  addAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  orders: MockOrder[];
  placeMockOrder: (order: Omit<MockOrder, 'id' | 'date' | 'status'>) => string;
}

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Ananya Sharma',
    phone: '+91 98204 55123',
    line1: 'Flat 602, Gulmohar Residency, Pali Hill, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    isDefault: true,
  },
];

const DEFAULT_ORDERS: MockOrder[] = [
  {
    id: 'SW-2026-8419',
    date: '2026-11-14',
    status: 'Delivered',
    paymentMethod: 'UPI (GPay)',
    totalAmount: 98420,
    giftWrap: true,
    items: [
      {
        productId: 'prod-01',
        name: 'Lakshmi Temple Necklace',
        purity: '22K',
        quantity: 1,
        price: 98420,
      },
    ],
    address: 'Flat 602, Gulmohar Residency, Bandra West, Mumbai 400050',
  },
];

export const useSwarnikaStore = create<SwarnikaStore>()(
  persist(
    (set, get) => ({
      locale: 'en',
      setLocale: (locale) => set({ locale }),

      cart: [],
      giftWrap: false,
      giftMessage: '',
      couponCode: '',
      isCartDrawerOpen: false,
      setCartDrawerOpen: (open) => set({ isCartDrawerOpen: open }),

      addToCart: (item, quantity = 1) => {
        const key = `${item.productId}::${item.purity}::${item.size || 'std'}::${item.engraving || ''}`;
        const existing = get().cart.find((c) => c.key === key);
        if (existing) {
          set({
            cart: get().cart.map((c) =>
              c.key === key ? { ...c, quantity: c.quantity + quantity } : c
            ),
            isCartDrawerOpen: true,
          });
        } else {
          set({
            cart: [...get().cart, { ...item, key, quantity }],
            isCartDrawerOpen: true,
          });
        }
      },

      updateCartQty: (key, quantity) => {
        if (quantity <= 0) {
          set({ cart: get().cart.filter((c) => c.key !== key) });
        } else {
          set({
            cart: get().cart.map((c) => (c.key === key ? { ...c, quantity } : c)),
          });
        }
      },

      removeFromCart: (key) => {
        set({ cart: get().cart.filter((c) => c.key !== key) });
      },

      clearCart: () => set({ cart: [], couponCode: '', giftWrap: false, giftMessage: '' }),

      setGiftWrap: (enabled, message) =>
        set((state) => ({
          giftWrap: enabled,
          giftMessage: message !== undefined ? message : state.giftMessage,
        })),

      setCouponCode: (code) => set({ couponCode: code.trim().toUpperCase() }),

      wishlist: ['prod-01', 'prod-04', 'prod-26'],
      toggleWishlist: (productId) => {
        const list = get().wishlist;
        if (list.includes(productId)) {
          set({ wishlist: list.filter((id) => id !== productId) });
        } else {
          set({ wishlist: [...list, productId] });
        }
      },

      recentlyViewed: [],
      recordView: (productId) => {
        const current = get().recentlyViewed.filter((id) => id !== productId);
        set({ recentlyViewed: [productId, ...current].slice(0, 8) });
      },

      trousseauChecked: ['tr-1', 'tr-3'],
      toggleTrousseauItem: (itemId) => {
        const list = get().trousseauChecked;
        set({
          trousseauChecked: list.includes(itemId)
            ? list.filter((x) => x !== itemId)
            : [...list, itemId],
        });
      },

      tryAtHomeSelection: ['prod-01', 'prod-04'],
      toggleTryAtHomeItem: (productId) => {
        const current = get().tryAtHomeSelection;
        if (current.includes(productId)) {
          set({ tryAtHomeSelection: current.filter((id) => id !== productId) });
        } else if (current.length < 5) {
          set({ tryAtHomeSelection: [...current, productId] });
        }
      },
      clearTryAtHomeSelection: () => set({ tryAtHomeSelection: [] }),

      addresses: DEFAULT_ADDRESSES,
      addAddress: (addr) =>
        set({
          addresses: [
            ...get().addresses,
            { ...addr, id: `addr-${Date.now()}` },
          ],
        }),

      orders: DEFAULT_ORDERS,
      placeMockOrder: (order) => {
        const orderId = `SW-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const newOrder: MockOrder = {
          ...order,
          id: orderId,
          date: new Date().toISOString().slice(0, 10),
          status: 'Confirmed',
        };
        set({
          orders: [newOrder, ...get().orders],
        });
        return orderId;
      },
    }),
    {
      name: 'swarnika-jewellers-storage',
      partialize: (state) => ({
        locale: state.locale,
        cart: state.cart,
        giftWrap: state.giftWrap,
        giftMessage: state.giftMessage,
        couponCode: state.couponCode,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        trousseauChecked: state.trousseauChecked,
        tryAtHomeSelection: state.tryAtHomeSelection,
        addresses: state.addresses,
        orders: state.orders,
      }),
    }
  )
);
