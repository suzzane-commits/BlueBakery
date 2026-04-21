const connectDB = require('../configs/dbconfig');
const Product = require('../models/cakeproductmodel');
const express = require('express');
// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {
        const { name, price, kcal } = req.body;

        // Validate input
        if (!name || !price) {
            return res.status(400).json({
                message: "Certain fields are required"
            });
        }

        // Create product in DB
        const product = await Product.create({
            name,
            price,
            kcal
        });

        res.status(201).json({
            message: "Product added successfully",
            data: product
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// GET PRODUCT BY ID
exports.getProductId = async (req, res) => {
    try {
        const id = req.params.id;

        const cake = await Product.findById(id);

        if (!cake) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(cake);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
// UPDATE PRODUCT
exports.updateProduct = async(req,res)=>{
    try {
        const id= req.params.id;
         const { name, price, kcal } = req.body;
         if (!name && !price && !kcal)
         {
            return res.status(400).json({
                message: "At least one field is required"
            });
         }
         const updateCake = await Product.findByIdAndUpdate(
            id,
            { name, price, kcal },
            { returnDocument: 'after', runValidators: true }
    );
         if (!updateCake){
            return res.status(404).json({
                message:"No updated product found"
            });
         }
         res.json({
            message:'Product has been updated',
            data:updateCake
         });
    } catch(error) {
        res.status(500).json({
            message:"Server error",
            error:error.message
        });
    }
};
//DELETE PRODUCT 
exports.deleteProduct= async(req,res)=>{
    try{
        const id= req.params.id;
        const deletecake= await Product.findByIdAndDelete(id);
        if(!deletecake) {
            return res.status(404).json({message: "Product not found"
            });
        }
        res.json({
            message: "Cake has been deleted successfully",
            data: deletecake
        });
    } catch{
        res.status(500).json({
            message:"Server error",
            error: error.message
        });
    };
};