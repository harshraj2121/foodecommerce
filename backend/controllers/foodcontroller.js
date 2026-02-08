import { error } from "console";
import fooodModel from "../models/fooodModel.js";
import fs from "fs";

const addFood = async (req, res) => {
    try {
      let image_filename = `${req.file.filename}`
      let {name, description, price, category} = req.body

      
      const food = await fooodModel.create({
          name,
          description,
          price,
          category,
          image: image_filename,
      })
      res.json({success: true, message:"Food Added successfully"})
    }catch {
        console.log(error)
        res.json({success: false, message:"Error"})
    }
}

const listFood = async (req, res) => {
    try{
        const foods = await fooodModel.find({});
        res.json({success: true, data:foods})
    } catch (error) {
        console.log(error)
        res.json({success: false, message:"error"})
    }
}

const removeFood = async (req, res) => {
    try {
        await fooodModel.findByIdAndDelete(req.body.id);
        res.json({success:true, message:"Food Removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:"error"})
    }
}

export {addFood, listFood, removeFood}