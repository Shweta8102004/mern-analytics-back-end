
import React, { useState } from "react";
import toast from "react-hot-toast";

function TransactionForm({ onAddTransaction }) {

    const [formData, setFormData] = useState({
        details: "",
        amount: "",
        type: "income",
        category: "Salary"
    });

    // Handle Input Change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // Handle Form Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        // Details Validation
        if (!formData.details.trim()) {
            toast.error("Please Enter Details!");
            return;
        }

        // Amount Validation
        if (
            !formData.amount ||
            !Number.isFinite(Number(formData.amount)) ||
            Number(formData.amount) <= 0
        ) {
            toast.error("Please Enter Valid Amount!");
            return;
        }

        // Add New Transaction
        onAddTransaction({
            ...formData,
            id: Date.now(),
            details: formData.details.trim(),
            amount: Number(formData.amount)
        });

        // Reset Form
        setFormData({
            details: "",
            amount: "",
            type: "income",
            category: "Salary"
        });

    };

    return (

        <div className="trans-form">

            <h3>Add Your Transaction</h3>

            <form onSubmit={handleSubmit}>

                <div className="grid-container">

                    {/* Details */}
                    <input
                        type="text"
                        name="details"
                        value={formData.details}
                        onChange={handleChange}
                        placeholder="Enter Details"
                    />

                    {/* Amount */}
                    <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="Enter Amount"
                        min="0.01"
                        step="0.01"
                    />

                    {/* Transaction Type */}
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                    >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>

                    {/* Category */}
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="Salary">Salary</option>
                        <option value="Freelance">Freelance</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Food">Food</option>
                        <option value="Tech">Tech</option>
                        <option value="Rent">Rent</option>
                        <option value="Others">Others</option>
                    </select>

                </div>

                <button type="submit">
                    Add Transaction
                </button>

            </form>

        </div>

    );
}

export default TransactionForm;
