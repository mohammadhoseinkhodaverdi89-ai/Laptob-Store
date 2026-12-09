import { useCartStore } from "../ZustandStore/Zustand";

function ShoppingCart() {
  const items = useCartStore((state) => state.product);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-500">
        <p className="text-xl font-bold mb-4">سبد خرید خالی است</p>
      </div>
    );
  }

  return (

<div className="space-y-4" dir="rtl">
  {items.map((item) => (
    <div
      key={item.id}
      className="group flex flex-col sm:flex-row gap-4 p-4 sm:p-5 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300"
    >
      <div className="w-full sm:w-32 h-40 sm:h-28 shrink-0 bg-gray-50 rounded-xl overflow-hidden">
        <img
          src={item.photo}
          alt={item.model}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <p className="font-bold text-gray-900 text-base sm:text-lg">
          {item.brand} {item.model}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          قیمت واحد: {item.price.toLocaleString("fa-IR")} تومان
        </p>

        <div className="flex items-center justify-between mt-4 gap-2">
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
            تعداد: {item.quantity}
          </span>

          <p className="text-base sm:text-lg font-extrabold text-indigo-600">
            {(item.price * item.quantity).toLocaleString("fa-IR")} تومان
          </p>
        </div>
      </div>
    </div>
  ))}

  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 mt-6">
    <div className="flex items-center justify-between">
      <span className="text-gray-600 font-medium">
        جمع کل سبد خرید
      </span>
    </div>
  </div>
</div>

  );
}

export default ShoppingCart;