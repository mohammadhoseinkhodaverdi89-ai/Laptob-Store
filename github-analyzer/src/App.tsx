import Header from "./Header/Header"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useState } from "react"
import { laptops } from "./dataBase"
import Productfilter from "./Header/Productfilter"
import Footer from "./Footer/Footer"
import Product from "./Product/Product"
import Shopping from "./ShoppingCart/Shopping"
import Favoritefilter from "./Header/favoriteFilter"

type LaptonInterface = typeof laptops

function App() {
  const [input, setInput] = useState<null | string>("");
  const [inputYear1,setInputYear1] = useState<number | null>(null)
  const [inputYear2,setInputYear2] = useState<number | null>(null)
  const [filtered,setFiltered] = useState<LaptonInterface>(laptops);
  const [year,setYear] = useState<number | null>(null);
  const [brand,setBrand] = useState<string | null>(null);
  const [order,setOrder] = useState<string>("ز بالا به پایین");
    const Allfilter = () => (
    [...laptops].filter((item) => {
      const filterInput = `${item.model} ${item.brand} ${item.cpu} ${item.gpu}`.toLowerCase().includes(String(input).toLowerCase());
      const filterYear = (inputYear1 === null || item.year >= Number(inputYear1)) && 
      (inputYear2 === null || item.year <= Number(inputYear2) )
      const filterBrand = brand === null || item.brand === brand;
      return filterInput && filterYear && filterBrand
    })
    .sort((a,b) => {
      if(order === "ز بالا به پایین") {
        return a.price - b.price
      }else{
        return b.price - a.price
      }
    }) 
  )
  return (
    <div className="w-full min-h-screen font-vazir md:px-2 bg-white" dir="rtl">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={
            <>
            <Header
            input={input}
            setInput={setInput}
            // filtered={filtered}
            setFiltered={setFiltered}
            // year={year}
            // setYear={setYear}
            inputYear1={inputYear1}
            setInputYear1={setInputYear1}
            setInputYear2={setInputYear2}
            inputYear2={inputYear2}
            brand={brand}
            setBrand={setBrand}
            order={order}
            setOrder={setOrder}
            Allfilter={Allfilter}
          />
          <Footer />
          <Product />
         </>
          } />
          <Route path="/filter" element={<Productfilter filtered={filtered} />}/>
          <Route path="/shopping" element={<Shopping />}/>
          <Route path="/favorite" element={<Favoritefilter />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App