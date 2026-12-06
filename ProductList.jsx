import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice'; // Make sure this path matches your file structure

const ProductList = ({ onNavigate }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartQuantity = useSelector((state) => state.cart.totalQuantity);
  
  // State to show a temporary "Added" message on the button
  const [addedToCart, setAddedToCart] = useState({});

  // Group plants into 3 categories (6 plants each)
  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { id: 1, name: 'Snake Plant', price: 25.00, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?q=80&w=500&auto=format&fit=crop' },
        { id: 2, name: 'Peace Lily', price: 30.00, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?q=80&w=500&auto=format&fit=crop' },
        { id: 3, name: 'Spider Plant', price: 15.00, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?q=80&w=500&auto=format&fit=crop' },
        { id: 4, name: 'Boston Fern', price: 20.00, image: 'https://images.unsplash.com/photo-1596547609652-9fc5d8d421d9?q=80&w=500&auto=format&fit=crop' },
        { id: 5, name: 'Rubber Plant', price: 35.00, image: 'https://images.unsplash.com/photo-1597055181300-e3633a917c9c?q=80&w=500&auto=format&fit=crop' },
        { id: 6, name: 'Aloe Vera', price: 18.00, image: 'https://images.unsplash.com/photo-1596547609652-9fc5d8d421d9?q=80&w=500&auto=format&fit=crop' },
      ]
    },
    {
      category: "Succulents & Cacti",
      plants: [
        { id: 7, name: 'Echeveria', price: 12.00, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=500&auto=format&fit=crop' },
        { id: 8, name: 'Barrel Cactus', price: 22.00, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?q=80&w=500&auto=format&fit=crop' },
        { id: 9, name: 'Jade Plant', price: 16.00, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?q=80&w=500&auto=format&fit=crop' },
        { id: 10, name: 'Zebra Haworthia', price: 14.00, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?q=80&w=500&auto=format&fit=crop' },
        { id: 11, name: 'Prickly Pear', price: 28.00, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?q=80&w=500&auto=format&fit=crop' },
        { id: 12, name: 'Burro’s Tail', price: 19.00, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=500&auto=format&fit=crop' },
      ]
    },
    {
      category: "Tropical Foliage",
      plants: [
        { id: 13, name: 'Monstera Deliciosa', price: 45.00, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=500&auto=format&fit=crop' },
        { id: 14, name: 'Fiddle Leaf Fig', price: 60.00, image: 'https://images.unsplash.com/photo-1597055181300-e3633a917c9c?q=80&w=500&auto=format&fit=crop' },
        { id: 15, name: 'Bird of Paradise', price: 55.00, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?q=80&w=500&auto=format&fit=crop' },
        { id: 16, name: 'Philodendron', price: 25.00, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=500&auto=format&fit=crop' },
        { id: 17, name: 'Calathea', price: 32.00, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?q=80&w=500&auto=format&fit=crop' },
        { id: 18, name: 'Anthurium', price: 40.00, image: 'https://images.unsplash.com/photo-1597055181300-e3633a917c9c?q=80&w=500&auto=format&fit=crop' },
      ]
    }
  ];

  const isPlantInCart = (name) => {
    return cartItems.some(item => item.name === name);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
    setTimeout(() => {
      setAddedToCart((prev) => ({ ...prev, [plant.name]: false }));
    }, 1500);
  };

  return (
    <div style={{ backgroundColor: '#f4f9f4', minHeight: '100vh' }}>
      
      {/* REQUIRED: Navbar with Home, Plants, Cart and Cart Quantity Indicator */}
      <nav className="navbar" style={{
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '15px 40px', 
        backgroundColor: '#2c5e2e', 
        color: 'white'
      }}>
        <h2 style={{ margin: 0 }}>Paradise Nursery</h2>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '30px', margin: 0, alignItems: 'center' }}>
          <li>
            <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.1rem', cursor: 'pointer' }}>Home</button>
          </li>
          <li>
            <button onClick={() => onNavigate('products')} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.1rem', cursor: 'pointer' }}>Plants</button>
          </li>
          <li>
            {/* Cart Icon with Quantity Indicator */}
            <button onClick={() => onNavigate('cart')} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🛒 Cart</span>
              <span style={{ 
                backgroundColor: '#f44336', 
                color: 'white', 
                borderRadius: '50%', 
                padding: '2px 8px', 
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}>
                {totalCartQuantity}
              </span>
            </button>
          </li>
        </ul>
      </nav>

      <div style={{ padding: '40px 20px' }}>
        <h1 style={{ textAlign: 'center', color: '#2c5e2e', marginBottom: '40px' }}>
          Our Plant Collection
        </h1>
        
        {/* REQUIRED: Grouped Categories with Headings */}
        {plantsArray.map((category, index) => (
          <div key={index} style={{ marginBottom: '50px', maxWidth: '1200px', margin: '0 auto 50px auto' }}>
            <h2 style={{ borderBottom: '2px solid #4CAF50', paddingBottom: '10px', color: '#2c5e2e' }}>
              {category.category}
            </h2>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '30px', 
              marginTop: '20px'
            }}>
              {category.plants.map((plant) => (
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
                    <p style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#2c5e2e', marginTop: 'auto' }}>
                      ${plant.price.toFixed(2)}
                    </p>
                    
                    <button 
                      onClick={() => handleAddToCart(plant)}
                      disabled={isPlantInCart(plant.name) || addedToCart[plant.name]}
                      style={{
                        marginTop: '15px',
                        padding: '10px',
                        backgroundColor: isPlantInCart(plant.name) ? '#a0a0a0' : '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: isPlantInCart(plant.name) ? 'not-allowed' : 'pointer',
                        fontWeight: 'bold',
                        transition: 'background-color 0.3s'
                      }}
                    >
                      {addedToCart[plant.name] ? 'Added!' : isPlantInCart(plant.name) ? 'Already in Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;