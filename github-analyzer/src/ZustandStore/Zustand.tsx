import { create } from "zustand";

interface CartItem {
  id: number;
  brand: string;
  model: string;
  price: number;
  photo?: string;
  quantity?: number;
}

interface CartState {
    product : CartItem[];
    addProduct : (item : Omit<CartItem,"quantity">) => void;
}

export const useCounterStore = create<CartState>((set) => ({
    product: [],
    addProduct : (item) => 
        set((state) => {
            const isExist = state.product.find((p) => p.id === item.id)
            if(isExist) {
                return {
                    product : state.product.map((p) => 
                    p.id === item.id ? {...p, quantity: (p.quantity ?? 0) + 1} : p
                    )
                }
            }
            return {product : [...state.product, {...item, quantity: 1}]}
        })
}))