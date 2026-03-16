import React from "react";
import "./LoginPopup.css";
import axios from "axios"
import { useState } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { useContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useLayoutEffect } from "react";
const LoginPopup = ({ setShowLogin }) => {
  
  
  const [currState, setCurrState] = useState("Login");
 
  const {url,setToken,setUser} = useContext(StoreContext)

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
const submitHandler = async (e)=>{
e.preventDefault()
let response;
try{
  if(currState==="Login"){
response = await axios.post(`${url}/api/user/login`,data)
}else{
   response = await axios.post(`${url}/api/user/register`,data)
}

 if (response.data.success) {
      localStorage.setItem("token", response.data.token);
      setToken(response.data.token);  
      setUser(response.data.user.name)
      setShowLogin(false);
      toast.success(response.data.message, {
                position: "top-right",
                autoClose: 3000,
                theme: "dark",
              });
    } else {
       toast.error(response.data.message || "Something went wrong!", {
                position: "top-right",
                autoClose: 5000,
                theme: "dark",
              });
              console.log(`${response.data.message}backend issue`);
    }

}catch(err){
    toast.error(err.response?.data?.message, {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
}

}



  return (
    <div className="login-popup">
     
      <form onSubmit={submitHandler} className="login-popup-container">
        {/* Title Row */}
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            src={assets.cross_icon}
            alt="Close"
            onClick={() => setShowLogin(false)}
          />
        </div>

        {/* Inputs */}
        <div className="login-popup-inputs">
          {currState === "Login" ? null : (
            <input type="text" name="name" onChange={changeHandler} placeholder="Your name" value={data.name} required />
          )}
          <input type="email" name="email" onChange={changeHandler} value={data.email} placeholder="Email address" required />
          <input type="password" name="password" onChange={changeHandler} value={data.password} placeholder="Password" required />
        </div>

        {/* Button */}
        <button type="submit" className="login-btn">
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Terms */}
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>

        {/* Switch */}
        {currState === "Login" ? (
          <p className="login-switch">
            Create a new account?{" "}
            <span onClick={() => setCurrState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p className="login-switch">
            Already have an account?{" "}
            <span onClick={() => setCurrState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default LoginPopup