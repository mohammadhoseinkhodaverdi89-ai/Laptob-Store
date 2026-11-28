import { useCartStore } from "../ZustandStore/Zustand";

function ShoppingCart() {
  const items = useCartStore((state) => state.product);
  const removeProduct = useCartStore((state) => state.removeProduct);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-500">
        <p className="text-xl font-bold mb-4">سبد خرید خالی است</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm"
        >
          <img
            src={item.photo}
            alt={item.model}
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div className="flex-1">
            <p className="font-bold text-gray-900">{item.brand} {item.model}</p>
            <p className="text-sm text-gray-500 mt-1">
              {item.price.toLocaleString("fa-IR")} تومان × {item.quantity}
            </p>
            <p className="text-lg font-bold text-gray-900 mt-2">
              {(item.price * item.quantity).toLocaleString("fa-IR")} تومان
            </p>
          </div>
          <button
            onClick={() => removeProduct(item.id)}
            className="text-red-500 hover:text-red-700 font-medium"
          >
            حذف
          </button>
        </div>
      ))}
      <div className="border-t border-gray-200 pt-4">
        <p className="text-right text-xl font-bold text-gray-900">
          جمع کل: {total.toLocaleString("fa-IR")} تومان
        </p>
      </div>
    </div>
  );
}

export default ShoppingCart;