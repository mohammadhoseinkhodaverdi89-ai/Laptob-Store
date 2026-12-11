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
  increament : (id : number) => void;
  decreament : (id : number) => void;
  // deleteProduct : (id: number) => void;
  
}

export const useCartStore = create<CartState>((set) => ({
  product: [],
  message: "افزودن به سبد خرید",
  addProduct: (item) =>
    set((state) => {
      return {
        product: [...state.product, { ...item, quantity: 1 }],
      };
    }),
  increament : (id) => {
    set((state) => {
      return {
        product : state.product.map((item) => (
          item.id === id ? {...item, quantity : item.quantity + 1} : item
        ))
      }
    })
  },
  decreament : (id) => 
    set((state) => {
      const item = state.product.find((item) => item.id === id)
      if (item?.quantity === 1) {
        return {
          product : state.product.filter((item) => (
            item.id !== id
          ))
        }
      }
      else {
        return {
          product : state.product.map((item) => (
            item.id === id ? {...item, quantity : item.quantity - 1 } : item
          ))
        }
      }
    })
  // deleteProduct : (id) =>
  //   set((state) => {
  //     return {
  //       product : state.product.filter((item) => {
  //         return item.id !== id
  //       })
  //     }
  //   })
}));
export default useCartStore;