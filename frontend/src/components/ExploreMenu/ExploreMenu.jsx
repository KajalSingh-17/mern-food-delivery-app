import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({category, setCategory}) => {
  return (  
    <div className='explore-menu' id='explore-menu'>
    <h1>Explore our Menu</h1>
    <p className='word'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut blanditiis quam quas nam, illo temporibus libero, necessitatibus rem aliquid est distinctio </p>
    <div className="explore-menu-list">
        {menu_list.map((item,index)=>{
            return(
            <div onClick={()=>{setCategory(yo=>yo===item.menu_name?"ALL":item.menu_name)}} className="explore-menu-list-item" key={index}>
                <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                <p>{item.menu_name}</p>
                    </div>
         )
        })}
    </div>
    <hr />
    </div>

  )
}

export default ExploreMenu