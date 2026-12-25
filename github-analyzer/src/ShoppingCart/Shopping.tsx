import { useCartStore } from "../ZustandStore/Zustand";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Trash2, CreditCard, ShoppingCart } from "lucide-react";
import { laptops } from "../dataBase";
function Shopping() {
  const Product = useCartStore((state) => state.product);
  const increament = useCartStore((state) => state.increament);
  const decreament = useCartStore((state) => state.decreament);
  const navigate = useNavigate();

  if (Product.length === 0) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex w-full max-w-md flex-col items-center justify-center gap-3.5 rounded-2xl bg-blue-100 px-5 py-16 shadow-md sm:max-w-lg sm:py-20 lg:max-w-xl">
          <p className="mb-1 w-fit text-blue-600">
            <ShoppingBag size={54} />
          </p>
          <h1 className="text-center text-lg font-bold text-black sm:text-xl">
            سبد خرید شما خالی است
          </h1>
          <p className="text-center text-sm text-gray-500 sm:text-base">
            اگر این دکمه را فشار دهید دست پر برمی‌گردید
          </p>
          <button
            onClick={() => navigate(-1)}
            className="rounded-sm border border-rose-600 bg-rose-600/30 px-5 py-2 text-red-600 transition-colors hover:bg-rose-600/40 sm:px-6"
          >
            نمایش
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50 px-3 pb-8 pt-2 sm:px-5 sm:pt-4 lg:px-8 lg:pt-6">
      <div className="mb-5 flex items-center justify-between gap-2 border-b border-gray-200 px-1 py-3 shadow-sm sm:mb-7 sm:px-3 sm:py-4 lg:mb-8 lg:px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="shrink-0 rounded-xl bg-rose-50 p-2.5 text-rose-600 sm:p-3">
            <ShoppingCart size={22} className="sm:h-[25px] sm:w-[25px]" />
          </div>

          <div className="min-w-0">
            <h1 className="text-base font-extrabold text-gray-800 sm:text-xl lg:text-2xl">
              سبد خرید من
            </h1>
            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              محصولات انتخاب‌شده شما
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="whitespace-nowrap rounded-full bg-rose-50 px-2.5 py-2 text-[10px] font-bold text-rose-600 sm:px-3 sm:text-xs">
            {Product.length} محصول
          </span>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 rounded-xl bg-gray-100 px-3 py-2 text-xs font-bold text-gray-700 transition-colors hover:bg-gray-200 sm:px-4 sm:text-sm"
          >
            بازگشت
            <ArrowLeft size={17} />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-screen-2xl space-y-4 sm:space-y-5 lg:space-y-6">
        {Product.map((item) => {
          const Finder = laptops.find((lap) => lap.id === item.id);

          return (
            <div
              key={item.id}
              className="flex w-full flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md sm:flex-row sm:items-stretch sm:gap-5 sm:p-5 lg:gap-7 lg:p-6"
            >
              <div className="flex h-40 w-full shrink-0 items-center justify-center rounded-xl bg-gray-50 p-3 sm:h-36 sm:w-40 md:h-44 md:w-48 lg:h-48 lg:w-56">
                <img
                  src={item.photo}
                  alt={`${item.brand} ${item.model}`}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="w-full min-w-0 flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4">
                  <h2 className="text-lg font-extrabold text-gray-800 sm:text-xl lg:text-2xl">
                    {item.brand} {item.model}
                  </h2>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-600">
                    لپ‌تاپ گیمینگ
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
                  <div className="rounded-xl bg-gray-50 p-3 lg:p-4">
                    <p className="mb-1 text-xs text-gray-400">پردازنده</p>
                    <p className="text-sm font-semibold text-gray-700 lg:text-base">
                      {Finder?.cpu}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3 lg:p-4">
                    <p className="mb-1 text-xs text-gray-400">کارت گرافیک</p>
                    <p className="text-sm font-semibold text-gray-700 lg:text-base">
                      {Finder?.gpu}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3 lg:p-4">
                    <p className="mb-1 text-xs text-gray-400">رم</p>
                    <p className="text-sm font-semibold text-gray-700 lg:text-base">
                      {Finder?.ram} GB
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3 lg:p-4">
                    <p className="mb-1 text-xs text-gray-400">حافظه</p>
                    <p className="text-sm font-semibold text-gray-700 lg:text-base">
                      {Finder?.storage} GB
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3 lg:p-4">
                    <p className="mb-1 text-xs text-gray-400">نرخ نوسازی</p>
                    <p className="text-sm font-semibold text-gray-700 lg:text-base">
                      {Finder?.refreshRate} Hz
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3 lg:p-4">
                    <p className="mb-1 text-xs text-gray-400">سال ساخت</p>
                    <p className="text-sm font-semibold text-gray-700 lg:text-base">
                      {Finder?.year}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col items-center gap-3 sm:w-44 sm:shrink-0 sm:justify-center md:w-48 lg:w-52">
                <div className="flex w-full items-center justify-between gap-2 sm:flex-col sm:items-end sm:border-r sm:border-gray-100 sm:pr-4 lg:pr-5">
                  <p className="text-xs text-gray-400 sm:self-start">
                    قیمت محصول
                  </p>
                  <p className="text-lg font-black text-rose-600 lg:text-xl">
                    {item.price.toLocaleString("fa-IR")}
                    <span className="mr-1 text-xs">تومان</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-rose-800 bg-rose-400/40 px-3 py-1.5 sm:mt-2">
                  <button
                    onClick={() => increament(item.id)}
                    className="px-1 text-lg text-rose-600"
                  >
                    +
                  </button>
                  <span className="text-rose-600">{item.quantity}</span>
                  {item.id === Finder?.id && item.quantity === 1 ? (
                    <button
                      onClick={() => decreament(item.id)}
                      className="text-rose-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  ) : (
                    <button
                      onClick={() => decreament(item.id)}
                      className="px-1 text-lg text-rose-600"
                    >
                      -
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Shopping;