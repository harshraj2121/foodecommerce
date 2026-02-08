import userModel from "../models/userModel.js"

const addToCart = async (req, res) => {
    try {
        // console.log(req.user.userId)
        // console.log(req.body.itemId)
        let userData = await userModel.findById(req.user.userId);
        if (!userData) {
          return res.status(404).json({ success: false, message: "User not found" });
        }
        // console.log(userData);

        let cartData = await userData.cartData;
        if(!cartData[req.body.itemId]){
            cartData[req.body.itemId] = 1
        } else {
            cartData[req.body.itemId] += 1
        }
        await userModel.findByIdAndUpdate(req.user.userId, {cartData: cartData});
        // console.log(cartData);
        res.json({success: true, message: "Item added to cart successfully"});
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error, Someting Broke!!"});
        
    }
}

const removeFromCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.user.userId);
        let cartData = await userData.cartData;
        if (cartData[req.body.itemId] > 0 ) {
            cartData[req.body.itemId] -= 1;
        }
        await userModel.findByIdAndUpdate(req.user.userId, {cartData: cartData});
        res.json({success: true, message: "Item removed from cart successfully"});
    } catch (error) {
     console.log(error);
     res.json({success: false, message: "Error, Someting Broke!!"});
        
    }
}

const getCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.user.userId);
        let cartData = await userData.cartData;
        res.json({success: true, cartData});
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error, Someting went wrong!!"});
        
    }
}

export { addToCart, removeFromCart, getCart };