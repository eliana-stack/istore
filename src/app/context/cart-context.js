"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  function increment(id) {
    setCartItems((cartItems) =>
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }
  function decrement(id) {
    setCartItems((cartItems) =>
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  }
  let total = 0;
  for (const item of cartItems){
    total += item.price *item.quantity
  }
  function addToCart(product) {
    const item = {
      id: product.id,
      image: product.image,
      name: product.name,
      price: product.price,
      initialPrice: product.initialPrice,
      quantity: 1,
    };
    setCartItems([item, ...cartItems]);
  }
  function removeFromCart(id) {
    setCartItems((cartItems) => cartItems.filter((item) => item.id !== id));
  }
  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, increment, decrement, total}}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartContext);
  return context;
}
