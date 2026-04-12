import foodModel from "../models/foodModel.js";
import fs from 'fs'


const addFood = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    let image_filename = req.file.filename;

    const { name, description, price, category } = req.body;

    const food = new foodModel({
      name,
      description,
      price,
      category,
      image: image_filename,
    });

    await food.save();

    console.log(food);

    return res.json({
      success: true,
      message: "Food Added",
    });

  } catch (error) {
    console.log("ADD FOOD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const listFood = async ( req , res ) =>{
try{
const foods = await foodModel.find ({})
res.json({
    success:true , 
    data:foods 
})
}catch(err){
res.json({
    success:false,
    message:err
})
console.log(err)
}

}


// remove food 
 const removeFood = async(req, res)=>{
    const  {_id} = req.body ; 
      if (!_id) {
    return res.json({
      success: false,
      message: "Food id is required"
    }) }
    try{

    const food = await foodModel.findById(_id) 

       if (!food) {
      return res.json({
        success: false,
        message: "Food not found"
      });
    }

    fs.unlink(`uploads/${food.image}`,(err)=>{
        if(err){
            console.log(`image delete error ${err.message}`) 
            }
        }
    )
    await foodModel.findByIdAndDelete(_id)
    res.json({
        success:true ,
        message : `${food.name} deleted successfully`
    })
    }catch(err){
    res.json({
        success:false,
        message : err.message
    }) 
    console.log(err)
    }
 }

export {addFood,listFood,removeFood}