"use client";

import products from "@/data/data-source";
import Dropdown from "../components/dropdown";
import Navbar from "../components/navbar";
import Product from "../components/product";
import Footer from "../home/sections/Footer-section";
import { useCart } from "../context/cart-context";

export default function DealsPage(){
  const {addToCart} = useCart()

  return (
    <div className="py-20">
      <Navbar />
      <div className="flex flex-col md:flex-row w-full px-8 lg:px-2">
        <section className="lg:w-[23vw] w-full space-y-6">
          <span className="text-blue-400 text-[12px]">
            <a>Home</a> / <a>Online deals</a>
          </span>
          <h1 className="mt-2 text-xl">Online deals</h1>
          <div className="space-y-4 lg:col-span-1">
            <h1 className="font-semibold text-2xl">Filter By</h1>
            <div className="space-y-2 ">
              <Dropdown
                title={"collections"}
                openIcon={"/icons8-plus.svg"}
                closeIcon={"/icons8-minus-24.png"}
              >
                <ul className="text-blue-500 text-sm">
                  <li>
                    <a>Accessories</a>
                  </li>
                </ul>
              </Dropdown>
              <hr className="border-black/10" />
              <Dropdown
                title={"Capacity"}
                openIcon={"/icons8-plus.svg"}
                closeIcon={"/icons8-minus-24.png"}
              >
                <ul className="text-blue-500 text-sm">
                  <li>
                    <a>Accessories</a>
                  </li>
                </ul>
              </Dropdown>
              <hr className="border-black/10" />
              <Dropdown
                title={"Color"}
                openIcon={"/icons8-plus.svg"}
                closeIcon={"/icons8-minus-24.png"}
              >
                <ul className="text-blue-500 text-sm">
                  <li>
                    <a>Accessories</a>
                  </li>
                </ul>
              </Dropdown>
              <hr className="border-black/10" />
              <Dropdown
                title={"processor"}
                openIcon={"/icons8-plus.svg"}
                closeIcon={"/icons8-minus-24.png"}
              >
                <ul className="text-blue-500 text-sm">
                  <li>
                    <a>Accessories</a>
                  </li>
                </ul>
              </Dropdown>
              <hr className="border-black/10" />
            </div>
          </div>
        </section>
        <section className="flex flex-1 flex-col px-4 gap-12 pt-15">
          <div className="border py-2 rounded-lg border-black/30 w-50 self-end">
            <Dropdown
              title={"Best selling"}
              openIcon={"/icons8-plus.svg"}
              closeIcon={"/icons8-minus-24.png"}
            >
              <ul className="flex flex-col absolute bg-white z-80 border-x-1 right-6  border-black/30 border-b-1 w-50">
                <li className="hover:bg-blue-700 px-1 hover:text-white">
                  <a>Accessories</a>
                </li>
                <li className="hover:bg-blue-700 px-1 hover:text-white">
                  <a>airpods</a>
                </li>
                <li className="hover:bg-blue-700 px-1 hover:text-white">
                  <a>Accessories</a>
                </li>
                <li className="hover:bg-blue-700 px-1 hover:text-white">
                  <a>airpods</a>
                </li>
              </ul>
            </Dropdown>
          </div>
          <div className="grid grid-cols-1  gap-8 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product, i) => (
              <Product
              id={product.id}
                key={i}
                image={product.image}
                colors={product.colors || []}
                name={product.name}
                price={product.price}
                priceValue={product.priceValue}
                initialPrice={product.initialPrice}
                addToCart={()=>addToCart(product)}
              />
            ))}
           
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
