import express from "express";
import {createWarehouse,getWarehouses} from "../controllers/warehouseController.js";

const warehouseRouter = express.Router();

warehouseRouter.post("/warehouses", createWarehouse);
warehouseRouter.get("/warehouses", getWarehouses);

export default warehouseRouter;