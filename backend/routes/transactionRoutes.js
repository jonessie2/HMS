import express from ("express");
import { createTransaction, getTransactions,updateTransaction,deleteTransaction } from ("../controllers/transactionController");

const transactionRouter = express.Router();

transactionRouter.post("/transactions", createTransaction);
transactionRouter.get("/transactions", getTransactions);
transactionRouter.put("/transactions/:id", updateTransaction);
transactionRouter.delete("/transactions/:id", deleteTransaction);   

export default transactionRouter;