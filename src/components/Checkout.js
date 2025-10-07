// CheckoutPage.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load cart from localStorage and normalize items.
    // Support items saved as either full product objects or minimal { id, quantity } entries.
    async function loadCart() {
      try {
        const raw = localStorage.getItem('cart');
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return;

        const normalized = await Promise.all(parsed.map(async (it) => {
          // if item already has price/title/image assume it's a full object
          if (it && it.price != null && it.title && it.image) {
            return { ...it, quantity: it.quantity || 1 };
          }

          // if item is minimal (id + quantity) or missing fields, fetch details
          const id = it.id || it.productId || it;
          try {
            const res = await fetch(`https://fakestoreapi.com/products/${id}`);
            if (!res.ok) throw new Error('fetch failed');
            const data = await res.json();
            return { ...data, quantity: (it.quantity || 1) };
          } catch (err) {
            // fallback: keep original (so UI won't crash) — price may be 0
            console.warn('Failed to fetch product for cart item', id, err);
            return { id, title: it.title || 'Unknown product', price: it.price || 0, image: it.image || '', quantity: it.quantity || 1 };
          }
        }));

        setCart(normalized);
      } catch (e) {
        console.error('Failed to parse cart from localStorage', e);
      }
    }

    loadCart();
  }, []);

  useEffect(() => {
    // persist cart so checkout stays in sync
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  function updateQty(id, qty) {
    if (qty < 1) return;
    setCart((c) => c.map((it) => (it.id === id ? { ...it, quantity: qty } : it)));
  }

  function removeItem(id) {
    setCart((c) => c.filter((it) => it.id !== id));
  }

  const subtotal = cart.reduce((s, it) => s + (Number(it.price) || 0) * (it.quantity || 1), 0);
  const shipping = subtotal > 0 ? 5.0 : 0;
  const total = +(subtotal + shipping).toFixed(2);

  function handleChange(e) {
    const { name, value } = e.target;
    setCustomer((s) => ({ ...s, [name]: value }));
  }

  async function handleComplete(e) {
    e.preventDefault();
    if (!customer.name || !customer.email || !customer.address) {
      alert('Please fill name, email and address.');
      return;
    }
    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    setLoading(true);
    try {
      // simulate API call
      await new Promise((res) => setTimeout(res, 900));

      // save minimal order record (optional)
      const order = { id: Date.now(), customer, items: cart, total, createdAt: new Date().toISOString() };
      try {
        localStorage.setItem('lastOrder', JSON.stringify(order));
      } catch (e) { /* ignore */ }

      // clear cart
      setCart([]);
      localStorage.removeItem('cart');

      alert('Order placed successfully.');
      navigate('/'); // go to home or confirmation page
    } catch (err) {
      console.error(err);
      alert('Failed to place order. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="checkout-container" style={{ maxWidth: 1000, margin: '30px auto', padding: 20 }}>
      <h2 style={{ marginBottom: 16 }}>Checkout</h2>

      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 420px', background: '#fff', padding: 18, borderRadius: 8, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' }}>
          <h3>Order Summary</h3>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              {cart.map((it) => (
                <div key={it.id} className="cart-item" style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                  <img src={it.image} alt={it.title} style={{ width: 80, height: 80, objectFit: 'contain', borderRadius: 6 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{it.title}</div>
                    <div style={{ color: '#666', fontSize: 14 }}>{`$${it.price} × ${it.quantity || 1}`}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700 }}>${((it.price || 0) * (it.quantity || 1)).toFixed(2)}</div>
                    <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                      <button onClick={() => updateQty(it.id, (it.quantity || 1) - 1)} style={{ padding: '6px 10px' }}>−</button>
                      <div style={{ padding: '6px 10px', minWidth: 32, textAlign: 'center' }}>{it.quantity || 1}</div>
                      <button onClick={() => updateQty(it.id, (it.quantity || 1) + 1)} style={{ padding: '6px 10px' }}>+</button>
                      <button onClick={() => removeItem(it.id)} style={{ padding: '6px 10px', marginLeft: 8, background: '#eee' }}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ borderTop: '1px solid #eee', paddingTop: 12, marginTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div>Subtotal</div>
              <div>${subtotal.toFixed(2)}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div>Shipping</div>
              <div>${shipping.toFixed(2)}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, marginTop: 8 }}>
              <div>Total</div>
              <div>${total.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <form onSubmit={handleComplete} style={{ width: 380, background: '#fff', padding: 18, borderRadius: 8, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' }}>
          <h3>Shipping & Payment</h3>

          <label style={{ display: 'block', marginTop: 12 }}>
            <div style={{ fontSize: 14, marginBottom: 6 }}>Name</div>
            <input name="name" value={customer.name} onChange={handleChange} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ddd' }} />
          </label>

          <label style={{ display: 'block', marginTop: 12 }}>
            <div style={{ fontSize: 14, marginBottom: 6 }}>Email</div>
            <input name="email" type="email" value={customer.email} onChange={handleChange} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ddd' }} />
          </label>

          <label style={{ display: 'block', marginTop: 12 }}>
            <div style={{ fontSize: 14, marginBottom: 6 }}>Address</div>
            <textarea name="address" value={customer.address} onChange={handleChange} rows={4} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ddd' }} />
          </label>

          <button type="submit" className="checkout-button" disabled={loading} style={{ marginTop: 18 }}>
            {loading ? 'Processing...' : `Complete Purchase — $${total.toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
