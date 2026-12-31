
import React, { useState, useCallback, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    // Convert MongoDB data into frontend format
    const formatTransaction = (item) => ({
        ...item,
        id: item._id,
        details: item.title || "",
        amount: Number(item.amount)
    });

    // Fetch Transactions from MongoDB
    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                if (!API_URL) {
                    throw new Error("Backend API URL is missing. Check your .env file.");
                }

                const response = await fetch(`${API_URL}/transaction/get`);
                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(result.message || "Failed to load transactions");
                }

                setTransactions(result.data.map(formatTransaction));
            } catch (error) {
                toast.error(error.message || "Could not connect to backend");
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    // Dashboard Calculations
    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const netBalance = totalIncome - totalExpense;

    // Add Transaction to MongoDB
    const addTransaction = useCallback(async (newTransaction) => {
        try {
            const response = await fetch(`${API_URL}/transaction/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: newTransaction.details,
                    amount: Number(newTransaction.amount),
                    type: newTransaction.type,
                    category: newTransaction.category
                })
            });

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || "Failed to add transaction");
            }

            setTransactions(prev => [
                ...prev,
                formatTransaction(result.data)
            ]);

            toast.success("Transaction Added Successfully!");
            return true;

        } catch (error) {
            toast.error(error.message || "Failed to add transaction");
            return false;
        }
    }, []);

    // Delete Transaction from MongoDB
    const deleteTransaction = useCallback(async (id) => {
        try {
            const response = await fetch(
                `${API_URL}/transaction/delete/${id}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || "Failed to delete transaction");
            }

            setTransactions(prev =>
                prev.filter(item => item.id !== id)
            );

            toast.success("Transaction Deleted Successfully!");

        } catch (error) {
            toast.error(error.message || "Failed to delete transaction");
        }
    }, []);

    // Edit Transaction in MongoDB
    const editTransaction = useCallback(async (transaction) => {
        const details = window.prompt(
            "Enter Details:",
            transaction.details
        );

        if (details === null) return;

        if (!details.trim()) {
            toast.error("Details cannot be empty!");
            return;
        }

        const amount = window.prompt(
            "Enter Amount:",
            transaction.amount
        );

        if (amount === null) return;

        if (
            !amount.trim() ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            toast.error("Enter valid amount!");
            return;
        }

        const category = window.prompt(
            "Enter Category:",
            transaction.category
        );

        if (category === null) return;

        if (!category.trim()) {
            toast.error("Category cannot be empty!");
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/transaction/update/${transaction.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        title: details.trim(),
                        amount: Number(amount),
                        category: category.trim()
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || "Failed to update transaction");
            }

            const updatedTransaction = formatTransaction(result.data);

            setTransactions(prev =>
                prev.map(item =>
                    item.id === transaction.id
                        ? updatedTransaction
                        : item
                )
            );

            toast.success("Transaction Updated Successfully!");

        } catch (error) {
            toast.error(error.message || "Failed to update transaction");
        }
    }, []);

    return (
        <>
            <Toaster position="top-right" />

            <div className="container">

                <Header />

                {/* Dashboard */}
                <div className="dashboard">

                    <h2>Dashboard</h2>

                    <div className="dashboard-cards">

                        <div className="card expense-card">
                            <p>Total Expense</p>
                            <h3>₹ {totalExpense.toFixed(2)}</h3>
                        </div>

                        <div className="card income-card">
                            <p>Total Income</p>
                            <h3>₹ {totalIncome.toFixed(2)}</h3>
                        </div>

                        <div className="card balance-card">
                            <p>Net Balance</p>
                            <h3>₹ {netBalance.toFixed(2)}</h3>
                        </div>

                    </div>
                </div>

                {/* Transaction Form */}
                <TransactionForm
                    onAddTransaction={addTransaction}
                />

                {/* Transaction List */}
                {loading ? (
                    <p>Loading transactions...</p>
                ) : (
                    <TransactionList
                        transactions={transactions}
                        onDelete={deleteTransaction}
                        onEdit={editTransaction}
                    />
                )}

            </div>
        </>
    );
}

export default App;
