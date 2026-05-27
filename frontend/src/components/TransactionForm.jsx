import { useEffect } from "react";

import api from "../api";

function transactionForm(){
    const [transaction,setTransaction]=useState([]);

    useEffect(()=>{
        loadTransactions();
    },[]);

    const loadTransactions=async()=>{
        const res= await api.get("/transactions");
        setTransaction(res.data.transactions);
    };

    return(
        <div className="p-5">
            <h1 className="text-2xl mb-3">Transactions</h1>
            {transaction.map((t)=>(
                <div key={t.id} className="border p-3 mb-2">
                    
                
                {t.type} - {t.quantityMoved}
                </div>
            ))}
        </div>
    )
}
export default transactionForm;