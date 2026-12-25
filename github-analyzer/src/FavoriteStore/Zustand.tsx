import { create } from "zustand"
import { laptops, type GamingLaptop } from "../dataBase"
import Product from "../Product/Product"
type FavoriteStore = {
    Product : GamingLaptop[]
    addFavorite : (item : GamingLaptop) => void
    deleteFavorite : (id : number) => void
}
export const useFavoriteStore = create<FavoriteStore>((set) => ({
    Product : [],
    addFavorite : (item) => 
        set((state) => {
            return {
              Product : [...state.Product,item]
            }
        }),
    deleteFavorite : (id) => 
        set((state) => {
           return {
             Product : state.Product.filter((item) => item.id !== id)
           }
        })
}))