"use client";

import { useState } from "react";

export default function CartItem({
  image,
  name,
  price,
  initialPrice,
  color,
  remove,
  increment,
  decrement,
  quantity
}) {

 
  return (
    <div className="flex justify-between border-y-black/30  border-y py-3 px-3 items-center text-black ">
      <div className={`${image} h-full w-[22vw] bg-contain bg-no-repeat bg-center mr-10`}></div>
      <div className="flex flex-col gap-2">
        <p className="font-semibold">{name}</p>
        <p className="text-xs">Color:{color}</p>
        <p className="text-red-600">{price}</p>
        <p className="line-through text-black/30">{initialPrice}</p>
        <div className="border gap-4 flex items-center w-max h-12">
          <button
            onClick={decrement}
            className="px-4 h-full text-white bg-black "
          >
            -
          </button>
          <p>{quantity}</p>
          <button
            onClick={increment}
            className="px-4 h-full text-white bg-black"
          >
            +
          </button>
        </div>
      </div>
      <button
        onClick={remove}
        className="self-start bg-gray-300 px-2 pb-1 text-sm rounded-full"
      >
        x
      </button>
    </div>
  );
}
