import {BrowserRouter,Routes, Route} from "react-router-dom";


import Navbar from "./components/Navbar";
import dashboard from "./pages/Dashboard";
import products from "./pages/Products";
import warehouse from "./pages/Warehouse";
import transactions from "./pages/Transactions";
import reports from "./pages/Reports";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";
import productForm from "./components/ProductForm";
import ReportForm from "./components/ReportForm";
import WarehouseForm from "./components/WarehouseForm";
import TransactionForm from "./components/TransactionForm";

function App(){
  return(
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<h1>Dashboard</h1>}/>
        <Route path="/products" element={<productForm/>}/>
        <Route path="/warehouse" element={<warehouseForm/>}/>
        <Route path="/transactions" element={<transactionForm/>}/>
        <Route path="/reports" element={<reportForm/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/logout" element={<Logout/>}/>

      </Routes>
    </BrowserRouter>
  )
}
export default App;