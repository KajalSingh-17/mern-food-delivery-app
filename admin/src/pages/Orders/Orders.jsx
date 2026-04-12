import React, { useEffect, useState } from 'react';
import './Orders.css';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/order/list`);
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error(response.data.message, { theme: 'dark' });
      }
    } catch (err) {
      toast.error('Failed to fetch orders', { theme: 'dark' });
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status,
      });
      if (response.data.success) {
        toast.success('Status updated!', { theme: 'dark', autoClose: 2000 });
        await fetchOrders();
      }
    } catch (err) {
      toast.error('Failed to update status', { theme: 'dark' });
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-page">
      <ToastContainer />
      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p className="no-orders">No orders found.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              {/* Icon */}
              <img src={assets.parcel_icon} alt="parcel" className="order-icon" />

              {/* Items */}
              <div className="order-items">
                <p className="order-items-title">
                  {order.items.map((item, i) => (
                    <span key={i}>
                      {item.name} x{item.quantity}
                      {i < order.items.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
                <p className="order-name">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <div className="order-address">
                  <p>{order.address.street},</p>
                  <p>
                    {order.address.city}, {order.address.state},{' '}
                    {order.address.zipcode}, {order.address.country}
                  </p>
                </div>
                <p className="order-phone">{order.address.phone}</p>
              </div>

              {/* Meta */}
              <div className="order-meta">
                <p>Items: {order.items.length}</p>
                <p className="order-price">${order.amount}</p>
              </div>

              {/* Status */}
              <select
                value={order.status}
                onChange={(e) => updateStatus(order._id, e.target.value)}
                className="order-status"
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;