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
    try {
      const raw = localStorage.getItem('cart');
      const cart = raw ? JSON.parse(raw) : [];

      const existing = cart.find((it) => it.id === product.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        // store only the fields Checkout expects (id, title, price, image, quantity)
        cart.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }

      localStorage.setItem('cart', JSON.stringify(cart));
    } catch (err) {
      console.error('Failed to add item to cart', err);
    }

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
