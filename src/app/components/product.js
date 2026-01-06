"use client";
import Link from "next/link";
export default function Product({
  colors = [],
  addToCart,
  image,
  initialPrice,
  price,
  name,
  id,
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex flex-col gap-1 group">
        <button className="bg-red-700 w-min px-2 py-1 text-white self-start">
          Save
        </button>
        <div
          className={`${image} bg-center bg-no-repeat bg-contain h-37 w-48`}
        ></div>
        <div className="group-hover:flex hidden absolute justify-center items-center bg-white/60 h-50 w-48">
        <Link href={`/product/${id}`}>
          <button className="border-2 rounded-lg border-blue-700 text-blue-700 py-2 px-4">
            Quick view
          </button>
        </Link>
        </div>
      </div>
      <p>{name}</p>
      <p className="text-red-500">{price}</p>
      <p className="line-through text-black/30">{initialPrice}</p>
      <button
        onClick={addToCart}
        className="bg-black text-white w-max py-2 px-4 text-sm"
      >
        Add to cart
      </button>
      <div className="flex items-center">
        {colors.map((color, i) => {
          return (
            <input key={i} className="w-5" type="color" defaultValue={color} />
          );
        })}
      </div>
    </div>
  );
}
