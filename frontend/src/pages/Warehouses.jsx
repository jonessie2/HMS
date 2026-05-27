import WarehouseForm from "../components/WarehouseForm";


function Warehouses(){
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5">
                Warehouses Management
            </h1>
            <WarehouseForm/>
        </div>
    )
}
export default WarehouseForm;