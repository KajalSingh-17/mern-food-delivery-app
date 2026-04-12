import React from 'react'
import './FoodDisplay.css' 
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category}) => {
console.log("FoodDisplay rendered");
    const {food_list} = useContext(StoreContext);

  return (
    <div className='food-display'>
<p className='heading'>Top dishes near you</p>
<div className="food-display-list">
   {food_list.map((item,index)=>(
  (!category || category === "ALL" || item.category === category) && (
    <FoodItem 
      key={index}
      id={item._id}
      price={item.price}
      name={item.name}
      description={item.description}
      image={item.image}
    />
  )
))}
    

</div>
    </div>
  )
}

export default FoodDisplay