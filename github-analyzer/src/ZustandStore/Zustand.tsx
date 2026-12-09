import { create } from "zustand";

interface CartItem {
  id: number;
  brand: string;
  model: string;
  price: number;
  photo?: string;
  quantity: number;
}

interface CartState {
  product: CartItem[];
  addProduct: (item: Omit<CartItem, "quantity">) => void;
  message : string
}

export const useCartStore = create<CartState>((set) => ({
  product: [],
  message: "افزودن به سبد خرید",
  addProduct: (item) =>
    set((state) => {
      const isExist = state.product.find((p) => p.id === item.id)
      if (isExist) {
        return {
          product: state.product.map((p) =>
            p.id === item.id
              ? { ...p, quantity: p.quantity + 1 }
              : p
          ),
        };
      }
      return {
        product: [...state.product, { ...item, quantity: 1 }],
        product : state.product.map((p) => (
          p.id === item.id ? message : "به سبد خرید اصافه شد" : message : 
        ))
      };
    }),
}));
export default useCartStore;