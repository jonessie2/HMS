import Warehouse from "../models/warehouseModel.js";

// INSERT WAREHOUSE
const createWarehouse = async (req, res) => {
    try {
        const warehouse = await Warehouse.create(req.body);
        await warehouse.save();
        res.json(warehouse);

    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

const getWarehouses = async (req, res) => {
    try {
        const warehouses = await Warehouse.find();
        res.json(warehouses);
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}
export default createWarehouse;