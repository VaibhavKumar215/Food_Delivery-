import userModel from "../Models/userModel.js";

//add items to user cart
const addToCart = async (req, res) => {
    try {

        const userData = await userModel.findById(req.body.userId)
        const cartData = await userData.cartData
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        }
        else {
            cartData[req.body.itemId] += 1;
        }

        await userModel.findByIdAndUpdate(req.body.userId, { cartData })
        res.json({ success: true, messasge: "Added To Cart" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, messasge: "Cannot add to cart" })
    }
}

// reduce items from user cart
const reduceFromCart = async (req, res) => {
    try {
        const userData = await userModel.findById(req.body.userId)
        const cartData = await userData.cartData;

        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1;
        }
        else{
            delete cartData[req.body.itemId];
        }

        await userModel.findByIdAndUpdate(req.body.userId, { cartData })
        res.json({ success: true, messasge: "Succcessfull reduced the item from cart" })
    } catch (error) {
        res.json({ success: false, messasge: "Error !!" })
    }
}

// remove items from user cart
const removeFromCart = async (req, res) => {
    try {
        const userData = await userModel.findById(req.body.userId)
        const cartData = await userData.cartData;

        if (cartData[req.body.itemId]) {
            delete cartData[req.body.itemId];
        }
        
        await userModel.findByIdAndUpdate(req.body.userId, { cartData })
        res.json({ success: true, messasge: "Succcessfull removed from cart" })
    } catch (error) {
        res.json({ success: false, messasge: "Error !!" })
    }
}
//fetch user cart data
const getCart = async (req, res) => {

    try {
        const userData = await userModel.findById(req.body.userId)
        const cartData = await userData.cartData
        res.json({ success: true, cartData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error!!" })
    }

}

export { addToCart, reduceFromCart, removeFromCart, getCart }