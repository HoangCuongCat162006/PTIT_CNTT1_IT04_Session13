import React from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

type Children1Props = {
  product: Product;
};

function Children1({ product }: Children1Props) {
  return (
    <div>
      <h2>Du lieu trong component con</h2>
      <p>Id: {product.id}</p>
      <p>Product name: {product.name}</p>
      <p>Price: {product.price.toLocaleString()} đ</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
}

export default Children1;
