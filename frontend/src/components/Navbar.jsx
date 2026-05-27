import {link} from "react-router-dom";

function Navbar(){
    return(
        <div className="bg-blue-700 text-white p-4 flex gap-5" >

            <link to="/">Dashboard</link>
            <link to="/products">Products</link>
            <link to="/warehouse">Warehouse</link>
            <link to="/transactions">Transactions</link>
            <link to="/reports">Reports</link>

        </div>
    )
}
export default Navbar;