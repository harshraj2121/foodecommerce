import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const placeOrder = async (req, res) => {
    
    const stripe = new Stripe(process.env.STRIPE_KEY);
    const frontendUrl = "http://localhost:5173";
    const userId = req.user.userId;
    const {items, amount, address} = req.body;

    try {
        const newOrder = await orderModel.create({
            userId,
            items,
            amount,
            address,
        })
        await userModel.findByIdAndUpdate(userId, {cartData: {}});

        const lineItems = req.body.items.map((item) => ({
            price_data:{
                currency: "inr",
                product_data: {name: item.name},
                unit_amount: item.price*100*80,
            },
            quantity: item.quantity,
        }))

        lineItems.push({
            price_data:{
                currency: "inr",
                product_data: {name: "Delivery Charges"},
                unit_amount:  2*100*80,
            },
            quantity: 1,
        })

        const session = await stripe.checkout.sessions.create({
            line_items: lineItems,
            mode: "payment",
            success_url: `${frontendUrl}/verify?success=true&orderId=${newOrder._id}`,
            success_url: `${frontendUrl}/verify?success=false&orderId=${newOrder._id}`,
        })

        res.json({success: true, session_url: session.url});
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error placing order" });
    }
}

const verifyOrder = async (req,res)  => {
    const {orderId, success} = req.body;
    try {
        if (success === "true") {
            await orderModel.findByIdAndUpdate(orderId, {payment: true});
            res.json({success: true, message: "Payment Successfull and Order Placed"});
        }
        else{
            await orderModel.findByIdAndDelete(orderId);
            res.json({success: false, message: "Payment Failed, Order Cancelled"});
        }
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error in verifying order"});
    }
}

const usersOrders = async (req,res) => {
    try {
        const orders = await orderModel.find({userId: req.user.userId});
        res.json({success: true, orders});
    } catch (error) {
        res.json({success: false, message: "Errors fetching orders"})
    }
}

// listing orders in admin pannel
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({success: true, data:orders})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error fetching orders"})
    }
}

//updating the order stauts
const updateStatus = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, {status: req.body.status});
        res.json({success: true, message: "status Updated"})
    } catch (error) {
        console.log(error)
        res.json({sucess: false, message: "Error"})
    }
}

export { placeOrder, verifyOrder, usersOrders, listOrders, updateStatus };