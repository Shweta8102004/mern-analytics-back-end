
import React, { useState } from "react";
import toast from "react-hot-toast";

function TransactionForm({ onAddTransaction }) {
    const [formData, setFormData] = useState({
        details: "",
        amount: "",
        type: "income",
        category: "Salary"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.details.trim()) {
            toast.error("Please Enter Details!");
            return;
        }

        if (
            !formData.amount ||
            !Number.isFinite(Number(formData.amount)) ||
            Number(formData.amount) <= 0
        ) {
            toast.error("Please Enter Valid Amount!");
            return;
        }

        const success = await onAddTransaction({
            details: formData.details.trim(),
            amount: Number(formData.amount),
            type: formData.type,
            category: formData.category
        });

        if (success) {
            setFormData({
                details: "",
                amount: "",
                type: "income",
                category: "Salary"
            });
        }
    };

    return (
        <div className="trans-form">
            <h3>Add Your Transaction</h3>

            <form onSubmit={handleSubmit}>
                <div className="grid-container">
                    <input
                        type="text"
                        name="details"
                        value={formData.details}
                        onChange={handleChange}
                        placeholder="Enter Details"
                    />

                    <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="Enter Amount"
                        min="0.01"
                        step="0.01"
                    />

                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                    >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>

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
