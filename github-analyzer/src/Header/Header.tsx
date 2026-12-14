import { UserRound, Menu, Laptop, Search, Funnel, CalendarDays, Tag, ArrowUpDown, LayoutGrid, ShoppingCart, Heart, House } from "lucide-react";
import photo1 from "./Photo/Neon Gaming Laptop on Rocky Ledge.png";
import photo2 from "./Photo/Mylove.jpg";
import React, { useEffect, useState } from "react";
import { laptops } from "../dataBase";
import { useNavigate } from "react-router-dom";
import { easeIn, easeOut, motion } from "framer-motion";

type Laptob = typeof laptops
interface headerProps {
    input: string | null
    setInput: React.Dispatch<React.SetStateAction<string | null>>

    // filtered: Laptob
    setFiltered: React.Dispatch<React.SetStateAction<Laptob>>

    Allfilter: () => Laptob

    inputYear1: null | number
    setInputYear1: React.Dispatch<React.SetStateAction<number | null>>


    inputYear2: null | number
    setInputYear2: React.Dispatch<React.SetStateAction<number | null>>

    brand: string | null
    setBrand: React.Dispatch<React.SetStateAction<string | null>>

    order: string
    setOrder: React.Dispatch<React.SetStateAction<string>>
}
function Header({ input, setInput, setFiltered, Allfilter, inputYear1, setInputYear1, inputYear2, setInputYear2, brand, setBrand, order, setOrder }: headerProps) {
    const [isopen, setIsopen] = useState<string | null>(null)
    const [count, setCount] = useState<number>(0)
    const navigate = useNavigate()
    const photos = [photo1, photo2]

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => (prev + 1) % photos.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])
    return (
        <div className="w-full">
            <header className="w-[100%] flex items-center justify-between px-3 py-3 fixed top-0 z-50  backdrop-blur-xl shadow-sm rounded-b-2xl border border-gray-300 md:hidden">
                <div>
                    <p><UserRound size={26} /></p>
                </div>
                <div className="flex items-center">
                    <h1 className="font-semibold text-xl">Laptob<span className="text-blue-600">Store</span></h1>
                    <p className="text-blue-600"><Laptop size={26} /></p>
                </div>
                <div>
                    <p><Menu size={26} /></p>
                </div>
            </header>


            <header className="md:flex w-full bg-gray-50 border-b-[1px] border-gray-200 shadow-md backdrop-blur-xl flex-row items-center justify-between md:px-4 lg:px-10 md:py-4 lg:py-5 md:fixed md:top-0 md:z-50">
                <div className="flex gap-5 lg:gap-8">
                    <div className="flex flex-row-reverse md:gap-1 lg:gap-2 items-center">
                        <h1 className="font-semibold md:text-base lg:text-lg">Laptob<span className="text-blue-600">Store</span></h1>
                        <p className="text-blue-600"><Laptop size={22} className="lg:w-6 lg:h-6" /></p>
                    </div>
                    <div>
                        <ul className="flex flex-row md:gap-5 lg:gap-7 md:text-sm lg:text-base cursor-pointer">
                            <li className="relative after:content-[''] after:absolute after:left-0 after:right-0 md:after:-bottom-6 lg:after:-bottom-7.5 after:h-[3px] after:bg-blue-600 after:scale-x-0 after:transition-transform after:duration-250 hover:after:scale-x-100 hover:text-blue-600 transition-all duration-250">خانه</li>
                            <li className="relative after:content-[''] after:absolute after:left-0 after:right-0  md:after:-bottom-6 lg:after:-bottom-7.5 after:h-[3px] after:scale-x-0 after:transition-transform after:duration-250 after:bg-blue-600 hover:after:scale-x-100 hover:text-blue-600 transition-all duration-250">محصولات</li>
                            <li className="relative after:content-[''] after:absolute after:left-0 after:right-0  md:after:-bottom-6 lg:after:-bottom-7.5 after:h-[3px] after:scale-x-0 after:transition-transform after:duration-250 after:bg-blue-600 hover:after:scale-x-100 hover:text-blue-600 transition-all duration-250">درباره ما</li>
                            <li className="relative after:content-[''] after:absolute after:left-0 after:right-0  md:after:-bottom-6 lg:after:-bottom-7.5 after:h-[3px] after:scale-x-0 after:transition-transform after:duration-250 after:bg-blue-600 hover:after:scale-x-100 hover:text-blue-600 transition-all duration-250">تماس باما</li>
                        </ul>
                    </div>
                </div>
                <div className="flex relative md:gap-6 lg:gap-8">
                    <input type="text" className="border shadow-xs border-gray-100 bg-gray-200 rounded-lg hover:ring-2 hover:ring-gray-300 md:pr-7 lg:pr-9 lg:pl-10 md:py-0.5 lg:py-1.5 placeholder:text-xs outline-0 focus:ring-1 focus:ring-gray-300 lg:placeholder:text-sm" placeholder="جستجو دراپتاب ها..." value={input ?? ""} onChange={((e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value))} />
                    <p className="absolute -translate-y-1/2 top-1/2 md:right-1.5 lg:right-2 text-gray-600"><Search size={15} className="lg:w-[18px] lg:h-[18px]" /></p>
                    <div className="flex flex-row items-center md:gap-6 lg:gap-7">
                        <p><ShoppingCart size={18} className="lg:w-6 lg:h-6" /></p>
                        <p><UserRound size={18} className="lg:w-6 lg:h-6" /></p>
                    </div>
                </div>
            </header>


            <div className="w-full relative mt-17 px-2 md:hidden">
                <input type="text" placeholder="جستجو در لپتاب ها..." className="bg-gray-200 w-full rounded-lg py-1.5 px-12 shadow-md outline-none " value={input ?? ""} onChange={((e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value))} />
                <p className="absolute top-2 right-5 text-gray-700"><Search size={19} /></p>
            </div>
            <div className="overflow-hidden relative mt-2.5  md:mt-25 md:h-[250px] ">
                <motion.img
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    src={photos[count]} alt="laptob-photos" className="rounded-2xl aspect-video md:aspect-none md:h-full md:w-full md:rounded-sm object-bottom" />
                {count === 1 ? (
                    <motion.div className="flex flex-col gap-2 items-start absolute -translate-y-1/2 top-1/2 right-0 text-white px-3">
                        <p className="bg-gradient-to-r from-blue-500 to-purple-600 text-xs font-medium px-2 py-1 rounded-2xl md:text-lg md:px-3 md:py-1.5">
                            قدرت بیشتر، تجربه بهتر
                        </p>

                        <h1 className="max-w-40 md:max-w-2xl text-xl md:text-2xl font-bold leading-8">
                            لپ‌تاپ‌های حرفه‌ای با
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                                {" "}بهترین
                            </span>
                            {" "}قیمت
                        </h1>

                        <p className="text-gray-300 text-xs leading-6">
                            انتخاب هوشمندانه برای کار، بازی و یادگیری
                        </p>
                        <button className="hidden md:flex md:bg-blue-500 md:text-white md:text-xs md:px-3 md:py-1.5 rounded-xl">مشاهده محصولات</button>
                    </motion.div>
                ) : (
                    <motion.div className="flex flex-col gap-2 items-start absolute -translate-y-1/2 top-1/2 right-0 text-white px-3">
                        <p className="bg-gradient-to-r from-blue-500 to-purple-600 text-xs font-medium px-2 py-1 rounded-2xl md:text-lg md:px-3 md:py-1.5">
                            دنیای تکنولوژی در دستان شما
                        </p>

                        <h1 className="max-w-40 md:max-w-2xl text-xl md:text-2xl font-bold leading-8">
                            لپتاب های اداری و دانشچویی 
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                                {" "}بهترین
                            </span>
                            {" "}اقساط
                        </h1>

                        <p className="text-gray-300 text-xs leading-6">
                            با جدیدترین مدل‌ها، محدودیت‌ها را کنار بگذارید.
                        </p>
                        <button className="hidden md:flex md:bg-blue-500 md:text-white md:text-xs md:px-3 md:py-1.5 rounded-xl">مشاهده محصولات</button>
                    </motion.div>
                )}
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1]
                }}
                className="relative flex flex-row-reverse items-center justify-between w-full h-full mt-4 px-2 sm:px-2 md:border md:border-gray-100 md:shadow-md md:px-1.5 md:py-3 md:rounded-lg">
                <button className="flex items-center md:justify-center gap-2 sm:gap-1.5 bg-blue-600 px-3 py-2.5 rounded-xl text-white text-xs sm:text-xs shadow-md md:shadow-sm md:w-2/4 md:px-0 md:py" onClick={() => {
                    setFiltered(Allfilter);
                    navigate("/filter")
                }}><Funnel size={18} />اعمال فیلتر</button>
                <div className="relative w-full">
                    <div className="flex flex-row gap-5">
                        <input type="text" value={inputYear1 ?? ""} className="md:shadow-md border border-gray-300 outline-0 md:w-[135px] md:px-3 md:rounded-xl md:placeholder:text-sm placeholder:text-gray-400 focus:ring-1 focus:ring-gray-400" onChange={((e) => setInputYear1(e.target.value))} placeholder="از سال" maxLength={4}/>
                        <span>-</span>
                        <input type="text" value={inputYear2 ?? ""} className="md:shadow-md border border-gray-300 outline-0 ring-0 md:w-[135px] md:px-3 md:py-0.5 md:rounded-xl md:placeholder:text-sm placeholder:text-gray-400 focus:ring-1 focus:ring-gray-400" onChange={((e) => setInputYear2(e.target.value))} placeholder="تا سال" />
                    </div>
                </div>
                <div className="relative w-4/5 hover:cursor-pointer">
                    <button onClick={(() => isopen === "brand" ? setIsopen("") : setIsopen("brand"))} className="flex gap-1.5 sm:gap-2 items-center text-xs sm:text-sm text-gray-700 bg-gray-100 px-3 py-2 rounded-xl shadow-md md:shadow-sm md:w-3/4 md:justify-center"><span className="text-gray-700"><Tag size={18} /></span>برند</button>
                    {isopen === "brand" && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 border border-gray-200 rounded-lg shadow-lg mt-2 px-3 py-2">
                            {["ASUS", "Lenovo", "Dell", "HP", "Acer"].map((item, index) => (

                                <p key={index} className={`text-xs transition-color transition-transform duration-300 hover:text-blue-600 hover:scale-95 active:scale-90 z-50
                                ${brand === item ? "text-blue-600" : "text-gray-700"}`} onClick={() => setBrand(item)}>{item}</p>
                            ))}
                        </div>
                    )}
                </div>
                <div className="relative w-full hover:cursor-pointer">
                    <button onClick={(() => isopen === "Sorting" ? setIsopen("") : setIsopen("Sorting"))} className="flex items-center gap-1.5 bg-gray-100 text-gray-700 px-3 py-2 text-xs sm:text-sm rounded-xl shadow-md md:shadow-sm md:w-3/4 md:justify-center"><span>< ArrowUpDown size={18} /></span>مرتب سازی</button>
                    <div>
                        {isopen === "Sorting" && (
                            <div className="absolute top-full -translate-x-1/2 left-1/2 mt-2 px-3 py-2 border border-gray-200 flex flex-col gap-1 rounded-xl">
                                {["از پایین به بالا", "از بالا به پایین"].map((item, index) => (
                                    <p key={index} className={`text-xs transition-all duration-300 hover:text-blue-600 hover:scale-105 active:scale-95
                                     ${order === item ? "text-blue-600" : "text-gray-700"}`} onClick={() => setOrder(item)}>{item}</p>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
export default Header