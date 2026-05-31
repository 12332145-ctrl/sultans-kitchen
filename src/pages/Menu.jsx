import React, { useState } from 'react';
import hummusImg from '../assets/hummus.jpg';
import tawookImg from '../assets/tawook.jpg';
import tabboulehImg from '../assets/tabbouleh.jpg';
import falafelImg from '../assets/falafel.jpg';       
import mutabbalImg from '../assets/mutabbal.jpg';     
import shawarmaImg from '../assets/shawwarma.jpg';     
import kabsaImg from '../assets/kabse.jpg';           
import kunafaImg from '../assets/kunafa.jpg';         
import baklavaImg from '../assets/baklava.jpg';       
function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const fullMenu = [
    { id: 1, name: "Classic Hummus", category: "Appetizers", description: "Creamy chickpeas blended with tahini, lemon juice, and garlic.", image: hummusImg },
    { id: 2, name: "Tabbouleh", category: "Appetizers", description: "Finely chopped parsley, ripe tomatoes, mint, and bulgur.", image: tabboulehImg },
    { id: 3, name: "Crispy Falafel", category: "Appetizers", description: "Deep-fried spiced chickpea patties served warm with smooth tahini sauce.", image: falafelImg },
    { id: 4, name: "Mutabbal", category: "Appetizers", description: "Smoky roasted eggplant dip mashed with garlic, yogurt, and olive oil.", image: mutabbalImg },
    { id: 5, name: "Shish Tawook", category: "Mains", description: "Charcoal-grilled skewers of tender marinated chicken breast.", image: tawookImg },
    { id: 6, name: "Beef Shawarma", category: "Mains", description: "Slow-roasted spiced beef shavings served with onions and sumac.", image: shawarmaImg },
    { id: 7, name: "Traditional Kabsa", category: "Mains", description: "Fragrant basmati rice cooked with premium spices, lamb, and roasted nuts.", image: kabsaImg },
    { id: 8, name: "Golden Kunafa", category: "Desserts", description: "Warm pastry layered with sweet melted cheese, soaked in orange-blossom syrup.", image: kunafaImg },
    { id: 9, name: "Assorted Baklava", category: "Desserts", description: "Crispy layers of phyllo dough filled with chopped nuts and rich honey.", image: baklavaImg }
  ];
  const filteredMenu = activeCategory === 'All' 
    ? fullMenu 
    : fullMenu.filter(item => item.category === activeCategory);
  return (
    <section className="page-section" style={{ padding: '40px 20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#2c3e50' }}>Sultan's Feast Menu</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {['All', 'Appetizers', 'Mains', 'Desserts'].map((category) => (
          <button 
            key={category}
            onClick={() => setActiveCategory(category)}
            style={{
              padding: '10px 20px',
              borderRadius: '25px',
              border: '2px solid #e67e22',
              backgroundColor: activeCategory === category ? '#e67e22' : 'transparent',
              color: activeCategory === category ? 'white' : '#e67e22',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', maxWidth: '1200px', margin: '0 auto' }}>
        {filteredMenu.map((dish) => (
          <div key={dish.id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <img src={dish.image} alt={dish.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>{dish.name}</h3>
              <p style={{ color: '#555', fontSize: '0.9rem', margin: 0 }}>{dish.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;