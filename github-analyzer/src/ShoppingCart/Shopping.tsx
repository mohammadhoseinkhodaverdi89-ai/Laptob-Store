import { useCartStore } from "../ZustandStore/Zustand";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Trash2, CreditCard, ShoppingCart } from "lucide-react";
import { laptops } from "../dataBase";
function Shopping() {
  const Product = useCartStore((state) => state.product)
  const increament = useCartStore((state) => state.increament)
  const decreament = useCartStore((state) => state.decreament)
  const navigate = useNavigate()
  if (Product.length === 0) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <div className="w-3/4 py-30 rounded-2xl flex flex-col justify-center items-center gap-3.5 bg-blue-100 shadow-md">
          <p className="text-blue-600 w-fit mb-1"><ShoppingBag size={54} /></p>
          <h1 className="text-lg text-black font-bold">سبد خرید شما خالی است</h1>
          <p className="text-sm text-gray-500">اگر این دکمه را فشار دهید دست پر بر میگردید</p>
          <button onClick={() => navigate(-1)} className="border border-rose-600 text-red-600 px-4 py-1.5 rounded-sm bg-rose-600/30">نمایش</button>
        </div>
      </div>
    )
  }
  return (
    <div className="w-full minh-screen">
      <div className="flex items-center justify-between border-b border-gray-200 py-3 sm:py-4 px-2 sm:px-5 mb-6 shadow-sm gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="bg-rose-50 text-rose-600 p-2.5 sm:p-3 rounded-xl shrink-0">
            <ShoppingCart size={22} className="sm:w-[25px] sm:h-[25px]" />
          </div>

          <div className="min-w-0">
            <h1 className="font-extrabold text-gray-800 text-base sm:text-xl">
              سبد خرید من
            </h1>
            <p className="text-[11px] sm:text-xs text-gray-400 mt-1">
              محصولات انتخاب‌شده شما
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="bg-rose-50 text-rose-600 text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-2 rounded-full whitespace-nowrap">
            {Product.length} محصول
          </span>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors"
          >  بازگشت
            <ArrowLeft size={17} />
          
          </button>
        </div>
      </div>
      <div>
        {Product.map((item) => {
          const Finder = laptops.find((lap) => lap.id === item.id)
          return (
            <div
              key={item.id}
              className="w-full flex flex-col sm:flex-row items-center gap-5
  bg-white border border-gray-200 rounded-2xl p-4 sm:p-5
  shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* تصویر محصول */}
              <div className="w-full sm:w-40 h-36 bg-gray-50 rounded-xl flex items-center justify-center p-3 shrink-0">
                <img
                  src={item.photo}
                  alt={`${item.brand} ${item.model}`}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* مشخصات محصول */}
              <div className="flex-1 w-full">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h2 className="text-lg font-extrabold text-gray-800">
                    {item.brand} {item.model}
                  </h2>
                  <span className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">
                    لپ‌تاپ گیمینگ
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">پردازنده</p>
                    <p className="text-sm font-semibold text-gray-700">{Finder?.cpu}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">کارت گرافیک</p>
                    <p className="text-sm font-semibold text-gray-700">{Finder?.gpu}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">رم</p>
                    <p className="text-sm font-semibold text-gray-700">{Finder?.ram} GB</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">حافظه</p>
                    <p className="text-sm font-semibold text-gray-700">{Finder?.storage} GB</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">نرخ نوسازی</p>
                    <p className="text-sm font-semibold text-gray-700">{Finder?.refreshRate} Hz</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">سال ساخت</p>
                    <p className="text-sm font-semibold text-gray-700">{Finder?.year}</p>
                  </div>
                </div>
              </div>

              {/* قیمت */}
              <div className="w-full flex flex-col items-center gap-3">
                <div className="w-full sm:w-auto sm:min-w-40 sm:border-r sm:pr-5 border-gray-100 flex sm:flex-col justify-between items-center sm:items-end gap-2">
                  <p className="text-xs text-gray-400">قیمت محصول</p>
                  <p className="text-lg font-black text-rose-600">
                    {item.price.toLocaleString("fa-IR")}
                    <span className="text-xs mr-1">تومان</span>
                  </p>
                </div>
                <div className="flex flex-row items-center gap-2 bg-rose-400/40 px-2 py-1 rounded-2xl border border-rose-800">
                  <button onClick={() => increament(item.id)} className="text-rose-600">+</button>
                  <span className="text-rose-600">{item.quantity}</span>
                  {item.id === Finder?.id && item.quantity === 1 ? (
                    <button onClick={() => decreament(item.id)} className="text-rose-600">
                      <Trash2 size={18} />
                    </button>
                  ) : (
                    <button onClick={() => decreament(item.id)} className="text-rose-600">
                      -
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
export default Shopping