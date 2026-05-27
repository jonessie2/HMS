import productForm from "../components/ProductForm";

function Products(){
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5">
                Products Management
            </h1>
            <productForm/>
        </div>
    )
}
export default Products;