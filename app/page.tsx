"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data.data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Products</h1>
      {products.map((product: any) => (
        <div key={product.id}>
          <p>{product.name} - ₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}