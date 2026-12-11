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
  increament : (id : numebr) => void
}
export const useCartStore = create<CartState>((set) => ({
  product: [],
  addProduct: (item) =>
    set((state) => {
      const isExist = state.product.find((p) => p.id === item.id)
      if (isExist) {
        return {
          product: state.product.map((p) =>
            p.id === item.id
              ? { ...p, message : "اضافه شده به سبد خرید"
               }
          ),
        };
      }
      return {
        product: [...state.product,{...item, quantity: 1 }],
      };
    }),
    increament : (id) =>
      set((state) => {

      })
}));
export default useCartStore;
