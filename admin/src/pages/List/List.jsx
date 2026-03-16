import React, { useEffect } from "react";
import "./List.css";
import axios from "axios";
import { useState } from "react";
import { assets } from "../../assets/assets";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const List = ({url}) => {
  
  const [list, setList] = useState("");

const fetchData = async () => {
      try {
        const response = await axios.get(`${url}/api/food/list`);
        if (response.data.success) {
          setList(response.data.data);
        } else {
          console.log("Backend error:", response.data.message);
        }
      } catch (error) {
        console.log("Error fetching data:", error.message);
      }
    };

 

  const removeFood = async(id)=>{
   try{
    const response = await axios.post(`${url}/api/food/remove`,{_id:id})
   if(response.data.success){
 toast.success(response.data.message, {
           position: "top-right",
           autoClose: 3000,
           theme: "dark",
         });
   }else{
         toast.error(response.data.message || "Something went wrong!", {
           position: "top-right",
           autoClose: 5000,
           theme: "dark",
         });
         console.log(`${response.data.message}backend issue to delete`);
   }
   }
   catch(err){
     toast.error(err.response?.data?.message || "Server or network error!", {
            position: "top-right",
            autoClose: 5000,
            theme: "dark",
          });
          console.log(`${err.response.data.message}axios failed in /List`);
   }
   await fetchData()
  }

 useEffect(() => {
    fetchData();
  }, []);

  return (
      
    <div className="all">
     <ToastContainer />
      <div className="list p-10">
        <h2>Food List</h2>
        {list.length === 0 ? (
          <p className="p-2 text-xl text-red-500">No food items found.</p>
        ) : (
          <div className="container">
            <div className="heading flex gap-5 ">
              <p>Image</p>
              <p>Name</p>
              <p>Category</p>
              <p>Price</p>
              <p>Action</p>
            </div>
            <div>
              {list.map((item) => (
                <div className="values" id={item._id}>
                  <img src={`${url}/images/${item.image}`} alt={item.name} />

                  <p>{item.name}</p>
                  <p>{item.category}</p>
                  <p>{item.price}</p>
                  <p className="cursor " onClick={()=>{
                    removeFood(item._id)
                  }}>X</p>
                </div>
               ) )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default List;
