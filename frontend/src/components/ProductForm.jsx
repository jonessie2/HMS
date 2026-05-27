import {useState} from "react";
import api from "../services/api";


function productForm(){
    const [product,setProduct]=useState({
        productCode:"",
        productName:"",
        Category:"",
        quantityInStock:0,
        unitPrice:0,
        supplierName:"",
        dateReceived:new Date()
        
    });
    const handleSubmit= async(e)=>{
        e.preventDefault();
        await api.post("/products",product);
        alert("Product Added Successfully");
};

return(
    <form onSubmit={handleSubmit} className="p-5">
        <input type="text" placeholder="productCode" className="border p-2 m-2" onChange={(e)=>setProduct({...product,productCode:e.target.value})}/>
        <input type="text" placeholder="productName" className="border p-2 m-2" onChange={(e)=>setProduct({...product,productName:e.target.value})}/>
        <input type="text" placeholder="Category" className="border p-2 m-2" onChange={(e)=>setProduct({...product,Category:e.target.value})}/>
        <input type="number" placeholder="quantityInStock" className="border p-2 m-2" onChange={(e)=>setProduct({...product,quantityInStock:parseInt(e.target.value)})}/>
        <input type="number" placeholder="unitPrice" className="border p-2 m-2" onChange={(e)=>setProduct({...product,unitPrice:parseFloat(e.target.value)})}/>
        <input type="text" placeholder="supplierName" className="border p-2 m-2" onChange={(e)=>setProduct({...product,supplierName:e.target.value})}/>
        <input type="date" placeholder="dateReceived" className="border p-2 m-2" onChange={(e)=>setProduct({...product,dateReceived:new Date(e.target.value)})}/>
        <button type="submit" className="bg-blue-500 text-white p-2 m-2">Add Product</button>


    </form>
)
}
export default productForm;