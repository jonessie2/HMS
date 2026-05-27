function WarehouseForm() {
    return (
        <div className="p-5">
            <input type="text" placeholder="Warehouse Name" className="border p-2 m-2" />
            <input type="text" placeholder="Location" className="border p-2 m-2" />
            <input type="number" placeholder="Capacity" className="border p-2 m-2" />
            <button className="bg-blue-500 text-white p-2 m-2">Add Warehouse</button>

            </div>
    )
}
export default WarehouseForm;

