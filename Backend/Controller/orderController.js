import orderModel from "../Models/orderModel.js";
import userModel from "../Models/userModel.js"

//Placing user order for frontend
const placeOrder = async(req,res) =>{

    try {
        const newOrder = new orderModel({
            userId:req.body.userId,
            items:req.body.items,
            amount:req.body.amount,
            address:req.body.address
        })
        await newOrder.save()
        await userModel.findByIdAndUpdate(req.body.userId,{cartData:{}})
        res.json({success:true,message:"Successfully placed the order"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error: Can't place order "})
    }
}

// user orders for frontend
const userOrders = async(req,res)=>{
    try {
        const orders = await orderModel.find({userId:req.body.userId})
        res.json({success:true,data:orders})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

//Listing orders for admin panel
const listOrders = async(req,res)=>{
    try {
        const orders = await orderModel.find({})
        res.json({success:true,data:orders})
    } catch (error) {
        
    }
}

//api for status update
const updateStatus = async(req,res)=>{
try {
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true,message:"Status updated"})
} catch (error) {
    console.log(error)
    res.json({success:false,message:"Error: Update Status"})
}
}

export {placeOrder,userOrders,listOrders,updateStatus}