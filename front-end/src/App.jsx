
import React, { useState, useCallback } from "react";
import toast, { Toaster } from "react-hot-toast";

import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

function App() {

    // Transaction Data
    const [transactions, setTransactions] = useState([
        {
            id: 1,
            details: "College Training",
            amount: 45000,
            type: "income",
            category: "Utilities"
        },
        {
            id: 2,
            details: "Gemini Subscription",
            amount: 5200,
            type: "expense",
            category: "Tech"
        },
        {
            id: 3,
            details: "Trip",
            amount: 1000,
            type: "expense",
            category: "Food"
        },
        {
            id: 4,
            details: "Marketing",
            amount: 1200,
            type: "expense",
            category: "Utilities"
        },
        {
            id: 5,
            details: "Freelance Project",
            amount: 18000,
            type: "income",
            category: "Freelance"
        },
        {
            id: 6,
            details: "Shopping",
            amount: 3500,
            type: "expense",
            category: "Shopping"
        }
    ]);

    // Dashboard Calculations
    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const netBalance = totalIncome - totalExpense;

    // Add Transaction
    const addTransaction = useCallback((newTransaction) => {

        setTransactions(prev => [...prev, newTransaction]);

        toast.success("Transaction Added Successfully!");

    }, []);

    // Delete Transaction
    const deleteTransaction = useCallback((id) => {

        setTransactions(prev =>
            prev.filter(item => item.id !== id)
        );

        toast.success("Transaction Deleted Successfully!");

    }, []);

    // Edit Transaction
    const editTransaction = useCallback((transaction) => {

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

        setTransactions(prev =>
            prev.map(item =>
                item.id === transaction.id
                    ? {
                        ...item,
                        details: details.trim(),
                        amount: Number(amount),
                        category: category.trim()
                    }
                    : item
            )
        );

        toast.success("Transaction Updated Successfully!");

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
                <TransactionList
                    transactions={transactions}
                    onDelete={deleteTransaction}
                    onEdit={editTransaction}
                />

            </div>
        </>
    );
}

export default App;
