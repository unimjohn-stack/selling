import React from 'react'
import axios  from 'axios'
import { useState, useEffect } from 'react'

function fakestore() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect (() => {
        fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setProducts(data);
        setLoading(false);
    })
     .catch((err) => console.error("Error fetching data:", err));
}, []);

 if (loading) return <p>Loading products...</p>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
      {products.map((product) => (
        <div key={product.id} className="product-card" style={{ border: '1px solid #ccc', padding: '10px' }}>
          <img src={product.image} alt={product.title} style={{ width: '100px' }} />
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default fakestore