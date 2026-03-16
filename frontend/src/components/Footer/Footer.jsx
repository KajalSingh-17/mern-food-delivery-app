import React from "react";
import { assets } from "../../assets/assets";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-right">
            <img src={assets.logo} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore alias quidem qui voluptatum, quisquam odit odio. Minima quis qui, quidem a magni vel molestias assumenda atque autem beatae voluptatibus cum?</p>
            <div className="footer-content-social-icon">
                <img src={assets.facebook_icon} alt="facebook" />
                <img src={assets.twitter_icon} alt="twitter" />
                <img src={assets.linkedin_icon} alt="instagram"/>
            </div>
        </div>

        <div className="footer-content-center">
            <h2>Company</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div className="footer-content-left">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>123-456-7890</li>
                <li>contact@tomato.com</li>
                </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">© 2024 FoodDel. All rights reserved.</p>
    </div>
  );
};

export default Footer;
