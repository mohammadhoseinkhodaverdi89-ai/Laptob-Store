import { laptops } from "../dataBase";
function Product(){
    return(
        <div>
            {laptops.map((item) => (
                <div>
                    <p>{item.cpu}</p>
                </div>
            ))}
        </div>
    )
}
export default Product