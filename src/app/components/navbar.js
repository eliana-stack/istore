"use client";
import { useState } from "react";
import SearchBox from "./search-box";
import Cart from "./cart";
import {useCart} from "../context/cart-context";
export default function Navbar({ toggle }) {
  const {cartItems} = useCart();
  const [searchBox, setSearchBox] = useState(false);
  const [cartDrawer, setCartDrawer] = useState(false);

  function displaySearch() {
    setSearchBox(true);
  }
  function closeSearch() {
    setSearchBox(false);
  }

  function openCart() {
    setCartDrawer(true);
  }
  function closeCart() {
    setCartDrawer(false);
  }
  return (
    <nav className="w-full fixed top-0 z-60 bg-black text-white p-6 flex justify-between items-center">
      {cartDrawer && <Cart close={closeCart} />}
      {searchBox && <SearchBox close={closeSearch} />}
      <button className="lg:hidden" onClick={toggle}>
        <img className="w-6" src="icons8-hamburger-menu.svg"></img>
      </button>
      <h1 className="font-extrabold text-3xl">iStore</h1>
      <div className="hidden lg:block">
        <ul className="flex items-center gap-4">
          <li>
            <a href="/online-deals" className="text-lg">
              Online deals
            </a>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              Mac<img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full  flex-col justify-center items-center fixed px-2 top-18 z-50 left-0 hidden group-hover:flex">
              <ul className="flex py-10 w-full mx-2 bg-black justify-between items-center  px-4  ">
                <li className="text-center">
                  <img
                    className="p-4 w-30"
                    src="noun-macbook-air-1596523-FFFFFF_200x.webp"
                  ></img>
                  Macbook pro
                </li>
                <li className="text-center">
                  <img className="p-4 w-30" src="macbook2.webp"></img> Macbook
                  pro
                </li>
                <li className="text-center">
                  <img className="p-4 w-30" src="macbook3.avif"></img> Macbook
                  pro
                </li>
                <li className="text-center">
                  <img className="p-4 w-30" src="macbook4.webp"></img> Macbook
                  pro
                </li>
                <li className="text-center">
                  <img className="p-4 w-30" src="macbook5.webp"></img> Macbook
                  pro
                </li>
              </ul>
              <div className="w-full bg-blue-400 h-8"></div>
            </div>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              iphone<img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full fixed z-50 top-18 left-0 hidden group-hover:flex">
              <ul className="flex w-full mx-2 bg-black justify-between items-center h-30 p-4  ">
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
              </ul>
            </div>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              ipad<img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full fixed  z-50 top-18 left-0 hidden group-hover:flex">
              <ul className="flex w-full mx-2 bg-black justify-between items-center h-30 p-4  ">
                <li>ipad pro</li>
                <li>ipad pro</li>
                <li>ipad pro</li>
                <li>ipad pro</li>
              </ul>
            </div>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              Apple Watch
              <img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full fixed z-50 top-18 left-0 hidden group-hover:flex">
              <ul className="flex w-full mx-2 bg-black justify-between items-center h-30 p-4  ">
                <li>Macbook pro</li>
                <li>Macbook pro</li>
                <li>Macbook pro</li>
                <li>Macbook pro</li>
              </ul>
            </div>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              Airpods<img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full fixed z-50 top-18 left-0 hidden group-hover:flex">
              <ul className="flex w-full mx-2 bg-black justify-between items-center h-30 p-4  ">
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
              </ul>
            </div>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              Accessories
              <img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full fixed z-50 top-18 left-0 hidden group-hover:flex">
              <ul className="flex w-full mx-2 bg-black justify-between items-center h-30 p-4  ">
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
              </ul>
            </div>
          </li>
          <li className="group">
            <a href="#" className="text-lg flex gap-1 items-center">
              Services<img className="h-4" src="icons8-dropdown-50.png"></img>
            </a>
            <div className=" w-full fixed z-50 top-18 left-0 hidden group-hover:flex">
              <ul className="flex w-full mx-2 bg-black justify-between items-center h-30 p-4  ">
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
                <li>iphone pro</li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
      <div className="flex px-2 gap-2 items-center w-28">
        <button onClick={displaySearch}>
          <img className="w-6 lg:w-10" src="/icons8-search.svg"></img>
        </button>
        <a className=" w-6 lg:w-10 hidden lg:block" href="/customer">
          <img className="w-10" src="/icons8-profile-50 (1).png"></img>
        </a>
        <button onClick={openCart}>
          <img className="w-6 lg:w-10" src="/icons8-cart-24.png"></img>
          {cartItems.length > 0 &&(
            <div className="bg-red-600 rounded-full absolute right-2.5 px-1 text-xs top-5">
              <p>{cartItems.length}</p>
            </div>
          )}
        </button>
      </div>
    </nav>
  );
}
