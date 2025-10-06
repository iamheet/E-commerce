// pages/ProductPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        setProduct(response.data);
      })
      .catch(error => console.error(error));
  }, [id]);

  function handleAddToCart(product) {
    // add to cart logic here if any
    navigate('/checkout');
  }

  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-page">
      <div className="left-column">
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>
        <h2 className="product-title">{product.title}</h2>
        <p className="product-short-desc">{product.description}</p>

        {/* price moved above the Add to cart button */}
        <p className="price">${product.price}</p>

        {/* Add to cart button moved below description and price */}
        <button
          className="add-to-cart"
          onClick={() => handleAddToCart(product)}
        >
          Add to cart
        </button>
      </div>

      <div className="product-details">
        {/* other product detail content can stay here */}
      </div>
    </div>
  );
};

export default ProductPage;
