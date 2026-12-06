import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  // Calculate the overall total price of all items in the cart
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.totalPrice, 0);
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', minHeight: '80vh' }}>
        <h2>Your Shopping Cart is Empty</h2>
        <p>Go back to the plant shop to add some green to your life!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#2c5e2e', marginBottom: '30px' }}>
        Your Shopping Cart ({totalQuantity} items)
      </h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {cartItems.map((item) => (
          <div key={item.id} style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'white',
            marginBottom: '15px',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            {/* Plant Image */}
            <img 
              src={item.image} 
              alt={item.name} 
              style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', marginRight: '20px' }} 
            />
            
            {/* Plant Details */}
            <div style={{ flexGrow: 1 }}>
              <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
              <p style={{ margin: 0, color: '#666' }}>Price: ${item.price.toFixed(2)}</p>
              <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#2c5e2e' }}>
                Subtotal: ${item.totalPrice.toFixed(2)}
              </p>
            </div>

            {/* Quantity Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: '20px' }}>
              <button 
                onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}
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

            {/* Remove Button */}
            <button 
              onClick={() => dispatch(removeItem(item.id))}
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
              Remove
            </button>
          </div>
        ))}

        {/* Cart Total Summary */}
        <div style={{
          marginTop: '30px',
          textAlign: 'right',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ margin: 0 }}>Total Amount: ${calculateTotalAmount().toFixed(2)}</h2>
          <button 
            onClick={() => alert("Proceeding to Checkout...")}
            style={{
              marginTop: '15px',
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
  );
};

export default CartItem;