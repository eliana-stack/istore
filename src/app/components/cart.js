import { useCart } from "../context/cart-context";
import CartItem from "./cart-item";

export default function Cart({ close }) {
  const { cartItems, removeFromCart, increment, decrement, total } = useCart();
  
  return (
    <div className="h-screen w-[70w] flex flex-col py-2 text-black bg-white fixed right-0 top-0 z-60">
      <button onClick={close} className="text-black px-8 self-end text-4xl">
        x
      </button>
      <p className="text-2xl  px-4 underline font-bold pb-14 pt-4">
        Shopping Cart
      </p>
      <div className="flex flex-col overflow-auto">
        {cartItems.map((item, i) => (
          <CartItem
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
            initialPrice={item.initialPrice}
            remove={() => removeFromCart(item.id)}
            increment={()=> increment(item.id)}
            decrement={()=> decrement(item.id)}
            quantity={item.quantity}
          />
        ))}
        <div className="py-8 px-4  bg-blue-50/40 ">
          <p className="flex justify-between items-center text-black font-semibold">
            subtotal <span>₦{total}</span>
          </p>
          <form className="flex flex-col gap-4 w-full  p-4">
            <textarea
              className="border-2 p-4 w-full rounded-2xl"
              placeholder="order notes"
              rows={4}
            />
            <p className="text-sm text-center">
              Tax inclcluded. shipping calculated at checkout
            </p>
         
              <a href="/checkout" className="p-2 bg-blue-400 text-sm text-white cursor-pointer ">
                Checkout
              </a>
         
          </form>
        </div>
      </div>
    </div>
  );
}
