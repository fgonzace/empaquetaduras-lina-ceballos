"use client";

import { useState } from "react";
import type { PublicProduct } from "@/lib/catalog-data";
import { addProductToCart } from "@/lib/cart";

type AddToCartButtonProps = {
  product: PublicProduct;
  className?: string;
  label?: string;
};

export function AddToCartButton({ product, className, label = "Agregar al carrito" }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        addProductToCart(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      disabled={product.stock <= 0}
    >
      {product.stock <= 0 ? "Sin stock" : added ? "Agregado" : label}
    </button>
  );
}
