import Stripe from "stripe";
import orderModel from "../models/orderModel.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const webhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.log("WEBHOOK ERROR", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;

    const order = await orderModel.findById(orderId);

    if (!order) return res.json({ received: true });

    // 🔥 FINAL LOGIC
    order.payment = true;
    order.status = "Food Processing";

    await order.save();

    console.log("✅ Payment success:", orderId);
  }

  res.json({ received: true });
};

export { webhook };