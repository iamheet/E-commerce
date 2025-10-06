// CheckoutPage.js
import React from 'react';

const CheckoutPage = () => {
  return (
    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f9f9f9' }}>
      <h2>💳 Checkout Page</h2>
      <p>Here you can finalize your order and complete the checkout process.</p>
      
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
        <h3>Order Summary</h3>
        <p><strong>Item:</strong> Awesome Product</p>
        <p><strong>Quantity:</strong> 1</p>
        <p><strong>Total Price:</strong> $29.99</p>

        <button
          style={{
            backgroundColor: '#28a745',
            color: '#fff',
            padding: '15px 30px',
            border: 'none',
            borderRadius: '30px',
            fontSize: '1.2rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            marginTop: '20px',
          }}
        >
          Complete Purchase
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
