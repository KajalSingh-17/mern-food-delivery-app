import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "./Verify.css";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const success = searchParams.get("success");
  const orderId = searchParams.get("order_id");

  useEffect(() => {
    // Redirect after 3 seconds
    const timer = setTimeout(() => {
      if (success === "true") {
        navigate("/myorders");
      } else {
        navigate("/");
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [success, navigate]);

  return (
    <div className="verify">
      <div className="verify-container">
        {success === "true" ? (
          <>
            <div className="icon success-icon">✓</div>
            <h1 className="success">Payment Successful</h1>
            <p>Your order has been placed successfully.</p>
            <p className="order-id">Order ID: {orderId}</p>
            <p className="redirect-text">Redirecting to your orders...</p>
          </>
        ) : (
          <>
            <div className="icon fail-icon">✕</div>
            <h1 className="fail">Payment Failed</h1>
            <p>Something went wrong. Please try again.</p>
            <p className="redirect-text">Redirecting to home...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default Verify;