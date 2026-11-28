import { create } from "zustand";
import Product from "../Product/Product";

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
}

export const useCounterStore = create<CartState>((set) => ({
    product: [],
    addProduct: (item) =>
        set((state) => {
            const isExist = state.product.find((prev) => prev.id === item.id)
            if (isExist) {
                return {
                    product: state.product.map((prev) => {
                        prev.id === item.id ? { ...prev, quantity: prev.quantity + 1 } : prev
                    })
                }
                }
                Product : [...state.product , {...item,quantity : 1}]
            })
}))