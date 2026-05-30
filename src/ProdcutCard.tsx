import React from 'react';
import type { Product } from './Product';

interface ProductCardProps {
  product: Product;
}

const ProdcutCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <article className="product-card">
      <img src={product.image} />
      <h3>Price: {product.title}</h3>
      <p>Category: {product.title}</p>
    </article>
  );
};
export default ProdcutCard;
