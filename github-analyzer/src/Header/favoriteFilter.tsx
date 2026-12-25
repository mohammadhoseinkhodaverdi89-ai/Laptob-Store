import { useFavoriteStore } from "../FavoriteStore/Zustand";

function favoriteFilter() {
    const Product = useFavoriteStore((state => state.Product))
    const deleteFavorite = useFavoriteStore((state) => state.deleteFavorite)
    return(
        <div>
            {Product.map((item) => (
                <div key={item.id}>
                    <img src={item?.photo} alt="" />
                    <h1>{item.brand}</h1>
                    <button onClick={() => deleteFavorite(item.id)}>حذف</button>
                </div>
            ))}
        </div>
    )
}
export default favoriteFilter