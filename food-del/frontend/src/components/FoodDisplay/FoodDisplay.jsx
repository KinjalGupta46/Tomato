import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../Context/StoreContext'

const FoodDisplay = ({ category, setCategory }) => {
  const { food_list } = useContext(StoreContext);

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <p className='explore-menu-text'>explore top menu dishes.</p>

      <div className='food-display-list'>
        {food_list && food_list.length > 0 ? (
          food_list.map((item, index) => (
            <div
              onClick={() =>
                setCategory(prev =>
                  prev === item.category ? "All" : item.category
                )
              }
              key={index}
              className='top-food-list-item'
            >
              <img
                src={item.image}
                className={category === item.category ? "active" : ""}
                alt={item.name}
              />
              <p>{item.name}</p>
            </div>
          ))
        ) : (
          <p>No food items found.</p>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
