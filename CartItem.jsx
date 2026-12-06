import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onNavigate }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  // 1. Make total calculation explicit (Sum of quantity * unit price)
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const handleDecrement = (item) => {
    if (item.quantity === 1) {
      // 4. Remove item if quantity reaches zero
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, amount: -1 }));
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', minHeight: '80vh' }}>
        <h2>Your Shopping Cart is Empty</h2>
        <button 
          onClick={() => onNavigate('products')}
          className="get-started-button"
          style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#2c5e2e', marginBottom: '30px' }}>
        Your Shopping Cart ({totalQuantity} items)
      </h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {cartItems.map((item) => {
          // 1. Explicit calculation for per-item subtotal
          const itemSubtotal = item.price * item.quantity;

          return (
            <div key={item.id} style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'white',
              marginBottom: '15px',
              padding: '15px',
              borderRadius: '8px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
              {/* 2. Added descriptive classNames */}
              <img 
                src={item.image} 
                alt={item.name} 
                className="cart-item-image"
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', marginRight: '20px' }} 
              />
              
              <div style={{ flexGrow: 1 }}>
                <h3 className="cart-item-name" style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
                <p className="cart-item-price" style={{ margin: 0, color: '#666' }}>Price: ${item.price.toFixed(2)}</p>
                <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#2c5e2e' }}>
                  Subtotal: ${itemSubtotal.toFixed(2)}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: '20px' }}>
                {/* 3. Decrement handles removal at zero */}
                <button 
                  onClick={() => handleDecrement(item)}
                  style={{ padding: '5px 12px', fontSize: '1.2rem', cursor: 'pointer', backgroundColor: '#e0e0e0', border: 'none', borderRadius: '4px' }}
                >
                  -
                </button>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold', width: '30px', textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button 
                  onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}
                  style={{ padding: '5px 12px', fontSize: '1.2rem', cursor: 'pointer', backgroundColor: '#e0e0e0', border: 'none', borderRadius: '4px' }}
                >
                  +
                </button>
              </div>

              <button 
                onClick={() => dispatch(removeItem(item.id))}
                className="cart-item-delete"
                style={{ 
                  padding: '10px 15px', 
                  backgroundColor: '#f44336', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '5px', 
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Delete
              </button>
            </div>
          );
        })}

        <div style={{
          marginTop: '30px',
          textAlign: 'right',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ margin: 0 }}>Total Amount: ${calculateTotalAmount().toFixed(2)}</h2>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '15px' }}>
            {/* 5. Continue Shopping Button */}
            <button 
              onClick={() => onNavigate('products')}
              className="get-started-button"
              style={{
                padding: '15px 30px',
                backgroundColor: '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '1.2rem',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Continue Shopping
            </button>

            <button 
              onClick={() => alert("Checkout Coming Soon!")}
              className="get-started-button"
              style={{
                padding: '15px 30px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '1.2rem',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;