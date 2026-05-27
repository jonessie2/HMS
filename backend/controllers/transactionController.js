import Transaction from "../models/Transaction.js";

// INSERT TRANSACTION
const createTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.create(req.body);
        await transaction.save();
        res.json(transaction);
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

// GET ALL TRANSACTIONS
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find();  
        res.json(transactions);
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }


};

// uprade transaction
const updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.json(transaction);
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    };
}

// delete transaction
const deleteTransaction = async(req,res)=>{
    try {
        await Transaction.findByIdAndDelete(req.params.id);
        res.json({message: "Transaction deleted"});
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    };
}


export default createTransaction;


