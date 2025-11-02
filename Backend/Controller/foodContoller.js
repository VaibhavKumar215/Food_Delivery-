import foodModel from "../Models/foodModel.js";
import fs from 'fs'

//add food items
const addFood = async(req,res)=>{

    let image_filename = `${req.file.filename}`
    const food = new foodModel({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        category:req.body.category,
        image:image_filename
    })
    try{
        await food.save()
        res.json({success:true,message:"Food Added"})
    }catch(error){
        console.log(error)
    }
}

//All food list
const listFood = async(req,res)=>{
    try{
        const foods = await foodModel.find({});
        if(!foods){
            res.json({success:false,data:"No food items to be listed"})
        }
        res.json({success:true,data:foods})
    }catch(error){
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

//remove food item
const removeFood = async(req,res)=>{
    try {
       
        const food = await foodModel.findById(req.body.id)
        if (!food) {
            return res.json({ success: false, message: "Food item not found" });
        }

         fs.unlink(`Uploads/${food.image}`, (error) => {
            if (error) {
                console.log("Error deleting image file:", error);
                return res.json({ success: false, message: "Error deleting file" });
            }
        });

        await foodModel.findByIdAndDelete(req.body.id)
        res.json({success:true,message:"Food Removed Successfully"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error removing food item"})
    }
}

export {addFood,listFood,removeFood}