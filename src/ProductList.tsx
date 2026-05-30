import React, { useEffect, useState } from 'react';
import ProductCard from './ProdcutCard';
import type { Product } from './Product';

const API_URL = 'https://fakestoreapi.com/products';

const ProductList: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [products, SetProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const fetchProdcuts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}?sort=${sortOrder}`);
        if (!response.ok) throw new Error('Failed to fetch');
        const data: Product[] = await response.json();
        SetProducts(data);
      } catch (err) {
        setError(err?.message || 'unKnown error');
      } finally {
        setLoading(false);
      }
    };
    fetchProdcuts();
  }, [sortOrder]);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOrder(e.target.value as 'asc' | 'desc');
  };
  return (
    <section>
      <h2>Product Listing</h2>
      <div>
        <label>
          Sort By:
          <select value={sortOrder} onChange={handleSortChange}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>
      {loading && <p>Loading Products...</p>}
      {error && <p>Error: {error}</p>}
      <div>
        {!loading &&
          !error &&
          products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </section>
  );
};

export default ProductList;
