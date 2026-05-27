import mongoose from 'mongoose';


const productSchema= new mongoose.Schema({
    ProductCode:String,
    ProductName:String,
    Category:String,
    quantityInStock:Number,
    unitPrice:Number,
    supplierName:String,
    dateReceived:Date
})
const ProductModel=mongoose.model('product',productSchema);

export default ProductModel;