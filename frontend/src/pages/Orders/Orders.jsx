import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import "./Orders.css";
import { StoreContext } from "../../context/StoreContext";

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${url}/api/order/user`, {
        headers: { token }
      });

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Amount:</b> ₹{order.amount}</p>

            {/* 🔥 FIXED STATUS */}
            <p>
              <b>Status:</b>{" "}
              <span className={`status ${order.status}`}>
                {order.status}
              </span>
            </p>

            <div className="items">
              {order.items.map((item, i) => (
                <p key={i}>
                  {item.name} x {item.quantity}
                </p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;