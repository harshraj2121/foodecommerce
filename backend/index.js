import express from "express";
import cors from "cors";
import foodRouter from "./routes/foodRouter.js"
import db from "./config/mongoose-connect.js"
import { addFood } from "./controllers/foodcontroller.js";
import userRouter from "./routes/userRoute.js";
import dotenv from "dotenv/config";
import cartRouter from "./routes/cartRoute.js";
import cookieParser from "cookie-parser";
import authMiddleware from "./middlewares/auth.js";
import orderRouter from "./routes/orderRoute.js";


const app = express();
const router = express.Router();

app.use(express.json())
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"], // ya jaha tumhara React frontend chal raha hai
    credentials: true
}));
app.use(cookieParser());


// api endpoints
app.use("/api/food", foodRouter)
app.use("/images", express.static('uploads'))
app.use("/api/user", userRouter)
app.use("/api/cart", cartRouter)
app.use("/api/order", orderRouter)
app.use("/api/verify", authMiddleware, (req, res) => {
  res.json({ success: true, userId: req.userId });
});


app.get("/" , (req, res)=>{
    res.send("Api working")
})

app.listen(3000)