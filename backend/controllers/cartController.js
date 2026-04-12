import userModel from "../models/userModel.js";
import authMiddleware from "../middleware/auth.js";

const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.body.itemId;
    let userData = await userModel.findById(userId);
    let cartData = userData.cartData;
    if (!cartData[itemId]) {
      cartData[itemId] = 1;
    } else {
      cartData[itemId] += 1;
    }
    await userModel.findByIdAndUpdate(userId, { cartData });
    return res.json({
      success: true,
      message: "Item added to cart successfully!",
    });
  } catch (err) {
    return res.json({
      success: false,
      message: "Error adding item to cart!",
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.body.itemId;
    let userData = await userModel.findById(userId);
    let cartData = userData.cartData;
    if (cartData[itemId] > 0) {
      cartData[itemId] -= 1;
    }
    await userModel.findByIdAndUpdate(userId, { cartData });
    return res.json({
      success: true,
      message: "Item removed from cart successfully!",
    });
  } catch (err) {
    return res.json({
      success: false,
      message: "Error removing item from cart!",
    });
  }
};

const getCartItems = async (req, res) => {
    try{
    const userId = req.user.id;
    let userData = await userModel.findById(userId);
    let cartData = userData.cartData;
    return res.json({
        success:true,
        cartData
    })
    }catch(err){
       return res.json({
        success:false,
        message:'error fetching cart data'
       })
    }
   
};

export { addToCart, removeFromCart, getCartItems };
