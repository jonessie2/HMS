import transactionForm from "../components/TransactionForm";


function Transactions(){
    return(
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5"> 
                Transactions Management
            </h1>
            <transactionForm/> 
            </div>
    )
}export default Transactions;

