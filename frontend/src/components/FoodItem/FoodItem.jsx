import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({ id, price, name, description, image }) => {
  const { addCart, removeCart, cartItem , url } = useContext(StoreContext)

  const count = cartItem[id] || 0

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img className='food-item-image' src={`${url}/images/${image}`} alt={name} />

        {/* + button */}
        {count === 0 && (
          <img
            className='add'
            onClick={() => addCart(id)}
            src={assets.add_icon_white}
            alt="Add Icon"
          />
        )}

        {/* counter (always present for animation) */}
        <div className={`food-item-count ${count > 0 ? "active" : ""}`}>
          <img onClick={() => removeCart(id)} src={assets.remove_icon_red} alt="remove" />
          <p>{count}</p>
          <img onClick={() => addCart(id)} src={assets.add_icon_green} alt="add" />
        </div>
      </div>

      <div className="food-item-info">
        <div className="food-item-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className='food-item-desc'>{description}</p>
        <p className='food-item-price'>${price}</p>
      </div>
    </div>
  )
}

export default FoodItem
