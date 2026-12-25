import { laptops } from "../dataBase";
import { CalendarDays, ShoppingCart, Trash2, Heart } from "lucide-react";
import { useCartStore } from "../ZustandStore/Zustand";
import { useNavigate } from "react-router-dom";
import photo from "./photo/Gemini_Generated_Image_5c444009549939a5.jpeg"
import { useFavoriteStore } from "../FavoriteStore/Zustand";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
function Product() {
    const product = useCartStore((state) => state.product);
    const addProduct = useCartStore((state) => state.addProduct);
    const increament = useCartStore((state) => state.increament);
    const deacrement = useCartStore((state) => state.decreament);
    const addFavorite = useFavoriteStore((state) => state.addFavorite)
    const Ref = useRef<HTMLDivElement>(null)
    const navigate = useNavigate();
    const result = laptops.slice(0, 10);
    const Finder = (id: number) => product.find((item) => {
        return item.id === id
    })
    const Next = () => {
        Ref.current?.scrollBy({ left: 400, behavior: "smooth" })
    }
    const Previews = () => {
        Ref.current?.scrollBy({ left: -400, behavior: "smooth" })
    }
    return (
        <div className="overflow-x-auto w-full h-full mt-2.5 px-2 py-2  md:px-4" ref={Ref}>
            <div className="flex flex-row items-center gap-2 h-full md:gap-4 w-full">
                <div className="hidden md:relative md:flex max-w-full h-full">
                    <img src={photo} alt="photo" className="rounded-xl md:h-[310px] lg:h-[325px]" />
                    <div className="absolute flex flex-col gap-0.5 px-3 -translate-y-3/5 top-1/2 items-start">
                        <h1 className="text-2xl text-white font-bold">برای گیمر ها <br />انتخابی بی نظیز!</h1>
                        <p className="text-gray-500 text-md">با پایین ترین قیمت<br /> و بهترین عملکرد</p>
                        <button className="bg-white px-2 py-0.5 rounded-xl text-md">توضیحات بیشتر</button>
                    </div>
                </div>
                <div className="w-[70%] flex flex-row gap-3 shrink-0 abolute">
                    <div className="fixed -translate-y-1/2 bottom-1/4 right-[96%] z-20">
                        <button className="pointer-events-auto border border-gray-100 bg-gray-700/20 backdrop-blur-sm rounded-full px-2 py-2" onClick={Previews} aria-label="بعدی">
                            <ChevronLeft size={18} />
                        </button>
                    </div>
                    <div className="fixed -translate-y-1/2 bottom-1/4 left-[96%] z-20">
                        <button className="pointer-events-auto border border-gray-100 bg-gray-700/20 backdrop-blur-sm rounded-full px-2 py-2" onClick={Next} aria-label="بعدی">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                    {result.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col gap-2 items-center z-10 w-[195px] h-[287px] shrink-0 border border-gray-100 rounded-xl py-2.5 px-4 shadow-md md:w-[230px] md:h-[310px] lg:w-[250px] lg:h-[325px] hover:-translate-y-1 transition-all duration-500 relative
                after:absolute after:content-[''] after:right-0 after:top-0 after:rounded-2xl after:w-[97%] after:h-[3px] after:scale-x-0 after:transition-all after:duration-600 after:text-blue-700 hover:after:scale-x-100 hover:after:bg-blue-400"
                        >
                            <div className="absolute top-1 left-2">
                                <button onClick={() => addFavorite(item)} className="text-gray-400"><Heart size={14} /></button>
                            </div>
                            <img
                                src={item.photo}
                                alt=""
                                className="w-full h-full object-cover object-fit aspect-[4/3]"
                            />

                            <div className="flex flex-col items-center gap-0.5">
                                <p className="text-center text-sm text-blue-500 font-semibold">
                                    {item.brand}
                                </p>
                                <p className="text-center text-xs text-black font-semibold">
                                    {item.model}
                                </p>
                            </div>

                            <ul className="flex flex-row-reverse text-[10px] text-gray-700 gap-2">
                                <li className="border-r border-r-gray-400 pr-2">
                                    {item.cpu}
                                </li>
                                <li className="border-r border-r-gray-400 pr-2">
                                    {item.gpu}
                                </li>
                                <li>{item.ram}</li>
                            </ul>

                            <div className="flex gap-4 items-center">
                                <p className="text-xs text-gray-700 flex items-center gap-0.5">
                                    {item.year}
                                    <CalendarDays size={18} />
                                </p>
                                <p className="text-xs text-gray-900">
                                    {item.price.toLocaleString("fa-IR")} تومان
                                </p>
                            </div>

                            {Finder(item.id) ? (
                                <div className="bg-gray-100 px-4 py-0.5 flex flex-row-reverse items-center justify-between w-2/3 border border-gray-200 shadow-md rounded-lg">
                                    <div className="flex flex-row-reverse items-center gap-4">
                                        {Finder(item.id)?.quantity === 1 ? (
                                            <button
                                                onClick={() => deacrement(item.id)}
                                                className="text-rose-600"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => deacrement(item.id)}
                                                className="text-rose-600"
                                            >
                                                -
                                            </button>
                                        )}

                                        <p className="text-rose-600">
                                            {Finder(item.id)?.quantity}
                                        </p>

                                        <button
                                            onClick={() => increament(item.id)}
                                            className="text-rose-600"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    className="text-xs flex flex-row items-center gap-3 text-white bg-gray-800/90 px-4 py-1.5 rounded-lg"
                                    onClick={() => addProduct(item)}
                                >
                                    <ShoppingCart size={18} />
                                    افزودن به سبد خرید
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>


    )
}
export default Product