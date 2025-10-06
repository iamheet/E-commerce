import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  if (!product) return null;
  return (
    <div className="product-card" style={{border: '1px solid #ddd', padding: 8, margin: 8}}>
      <Link to={`/product/${product.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
        <img src={product.image} alt={product.title} style={{width: 120, height: 120, objectFit: 'contain'}} />
        <h3 style={{fontSize: 14}}>{product.title}</h3>
        <p style={{margin: '4px 0'}}>${product.price}</p>
      </Link>
    </div>
  );
}