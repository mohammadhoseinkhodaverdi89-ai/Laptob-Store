import { useNavigate } from "react-router-dom";
import { LayoutGrid, ShoppingCart, Heart, House } from "lucide-react";
import useCartStore from "../ZustandStore/Zustand";

const items = [
    { id: 1, icon: House, title: "خانه" },
    { id: 2, icon: LayoutGrid, title: "دسته بندی" },
    { id: 3, icon: ShoppingCart, title: "سبد خرید" },
    { id: 4, icon: Heart, title: "علاقه مندی ها" }
]

function Footer() {
    const navigate = useNavigate()
    const Product = useCartStore((state) => state.product)
    return (
        <footer className="md:hidden w-full fixed bottom-0 flex justify-between border border-gray-200 rounded-t-2xl py-3 px-4 shadow-[0_-5px_4px_rgba(0,0,0,0.15)] backdrop-blur-md">
            {items.map((item) => {
                const Icon = item.icon
                return (
                    <div className="group relative flex flex-col items-center" key={item.id} onClick={() => {
                        if (item.id === 3) {
                            navigate("/shopping");
                        }
                    }}>
                        <p className="transition-all duration-300 group-hover:text-blue-600"><Icon className="transition-all duration-100 group-hover:fill-blue-600" /></p>
                        <p className="text-xs text-gray-800 flex flex-col items-center transition-colors duration-300 group-hover:text-blue-600">{item.title}</p>
                        {
                            item.id === 3 && Product.length >= 1 ? (
                                <p className="absolute -top-3 -translate-x-1/2 left-3/4 bg-rose-500 rounded-full w-5 px-1.5 h-5 text-white text-sm">{Product.length === 0 ? null : Product.length}</p>
                            ) : (
                                null
                            )
                        }
                    </div>
                )
            })}
        </footer>
    );
}

export default Footer;
