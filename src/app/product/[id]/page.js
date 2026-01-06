"use client";

import products from "@/data/data-source";
import { useEffect, useState } from "react";

export default function ({ params }) {
  const [product, setProduct] = useState({});

  function selectProductById(id) {
    setProduct(() => products.find((item) => id === item.id));
  }
  useEffect(() => {
    selectProductById(params.id);
  }, [params?.id]);
  return (
    <div>
      <p>{product.name}</p>
      <p>{product.price}</p>
    </div>
  );
}
