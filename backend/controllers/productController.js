import Product from "../models/Product.js";

// INSERT PRODUCT
const createProducts = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            msg: "Product created",
            product
        });
    

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            msg: "Products retrieved",
            products
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        })

    }
}

export default createProduct;