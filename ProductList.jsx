import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice'; // Make sure this path matches your file structure

const ProductList = () => {
  const dispatch = useDispatch();
  // Access cart items to know if a plant is already in the cart
  const cartItems = useSelector((state) => state.cart.items);
  
  // State to show a temporary "Added" message on the button
  const [addedToCart, setAddedToCart] = useState({});

  // Sample plant data (You can replace these with your own images/details)
  const plants = [
    {
      id: 1,
      name: 'Snake Plant',
      price: 25.00,
      image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?q=80&w=500&auto=format&fit=crop',
      description: 'Hardy and perfect for beginners.'
    },
    {
      id: 2,
      name: 'Monstera Deliciosa',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=500&auto=format&fit=crop',
      description: 'Famous for its natural leaf holes.'
    },
    {
      id: 3,
      name: 'Fiddle Leaf Fig',
      price: 60.00,
      image: 'https://images.unsplash.com/photo-1597055181300-e3633a917c9c?q=80&w=500&auto=format&fit=crop',
      description: 'A stunning statement plant for bright rooms.'
    },
    {
      id: 4,
      name: 'Peace Lily',
      price: 30.00,
      image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?q=80&w=500&auto=format&fit=crop',
      description: 'Beautiful white blooms and air-purifying.'
    },
    {
      id: 5,
      name: 'Aloe Vera',
      price: 20.00,
      image: 'https://images.unsplash.com/photo-1596547609652-9fc5d8d421d9?q=80&w=500&auto=format&fit=crop',
      description: 'Soothing gel inside its leaves.'
    },
    {
      id: 6,
      name: 'ZZ Plant',
      price: 35.00,
      image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=500&auto=format&fit=crop',
      description: 'Extremely tolerant of low light.'
    }
  ];

  // Check if a specific plant is already in the cart
  const isPlantInCart = (id) => {
    return cartItems.some(item => item.id === id);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    
    // Show "Added" feedback temporarily
    setAddedToCart((prev) => ({ ...prev, [plant.id]: true }));
    setTimeout(() => {
      setAddedToCart((prev) => ({ ...prev, [plant.id]: false }));
    }, 1500);
  };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f4f9f4', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#2c5e2e', marginBottom: '30px' }}>
        Our Plant Collection
      </h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '30px', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        {plants.map((plant) => (
          <div key={plant.id} style={{
            backgroundColor: 'white',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <img 
              src={plant.image} 
              alt={plant.name} 
              style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
            />
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{plant.name}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px' }}>
                {plant.description}
              </p>
              <p style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#2c5e2e', marginTop: 'auto' }}>
                ${plant.price.toFixed(2)}
              </p>
              
              <button 
                onClick={() => handleAddToCart(plant)}
                disabled={isPlantInCart(plant.id) || addedToCart[plant.id]}
                style={{
                  marginTop: '15px',
                  padding: '10px',
                  backgroundColor: isPlantInCart(plant.id) ? '#a0a0a0' : '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: isPlantInCart(plant.id) ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold',
                  transition: 'background-color 0.3s'
                }}
              >
                {addedToCart[plant.id] ? 'Added!' : isPlantInCart(plant.id) ? 'Already in Cart' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;