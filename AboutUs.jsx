import React from 'react';
import './AboutUs.css'; // Optional: if you have specific styles for this component

const AboutUs = () => {
  return (
    <div className="about-us-container" style={{ padding: '40px', textAlign: 'center' }}>
      <h1>About Paradise Nursery</h1>
      
      <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '20px auto', lineHeight: '1.6' }}>
        Welcome to Paradise Nursery, your ultimate destination for beautiful, high-quality houseplants. 
        Founded with a passion for bringing nature indoors, we believe that every space deserves a touch of green. 
      </p>

      <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '20px auto', lineHeight: '1.6' }}>
        Our mission is to make plant parenting easy and accessible for everyone. Whether you are a seasoned 
        plant enthusiast or just starting your green journey, we carefully curate our selection to ensure 
        you find the perfect plant to brighten your home or office. 
      </p>

      <h2>Why Choose Us?</h2>
      <ul style={{ listStyleType: 'none', padding: 0, fontSize: '1.1rem', lineHeight: '2' }}>
        <li>🌱 <strong>Premium Quality:</strong> We source only the healthiest plants.</li>
        <li>🚚 <strong>Safe Delivery:</strong> Carefully packaged to arrive fresh at your door.</li>
        <li>💚 <strong>Expert Support:</strong> Our team is here to help you care for your plants.</li>
      </ul>
    </div>
  );
};

export default AboutUs;