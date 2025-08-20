import React, { useState } from "react";
import Children1 from "./ChildrenComponent";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function ParentComponent() {
  const [product] = useState<Product>({
    id: 1,
    name: "Buoi ba roi",
    price: 12000,
    quantity: 6,
  });

  return (
    <div>
      <Children1 product={product} />
    </div>
  );
}

export default ParentComponent;
