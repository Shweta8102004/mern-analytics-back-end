
import React, { useState } from "react";

function TransactionList({ transactions, onDelete, onEdit }) {

    const [filter, setFilter] = useState("all");

    // Filter Transactions
    const filteredTransactions = transactions.filter(item => {

        if (filter === "all") {
            return true;
        }

        return item.type === filter;

    });

    return (

        <div className="table-container">

            <div className="filter">

                <h3>Transactions</h3>

                {/* Filter Dropdown */}
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All Transactions</option>
                    <option value="income">Income Only</option>
                    <option value="expense">Expense Only</option>
                </select>

            </div>

            <table>

                <thead>
                    <tr>
                        <th>#</th>
                        <th>Details</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredTransactions.map((item, index) => (

                        <tr key={item.id}>

                            <td>{index + 1}</td>

                            <td>{item.details}</td>

                            <td>

                                <span className={
                                    item.type === "income"
                                        ? "income-badge"
                                        : "expense-badge"
                                }>

                                    {item.type === "income"
                                        ? "Income"
                                        : "Expense"}

                                </span>

                            </td>

                            <td className={
                                item.type === "income"
                                    ? "income"
                                    : "expense"
                            }>

                                {item.type === "income" ? "+" : "-"}
                                {Number(item.amount).toFixed(2)}

                            </td>

                            <td>{item.category}</td>

                            <td className="action-btns">

                                {/* Edit Button */}
                                <button
                                    type="button"
                                    className="edit-btn"
                                    onClick={() => onEdit(item)}
                                >
                                    Edit
                                </button>

                                {/* Delete Button */}
                                <button
                                    type="button"
                                    className="delete-btn"
                                    onClick={() => onDelete(item.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {/* No Data Message */}
            {filteredTransactions.length === 0 && (

                <p className="no-data">
                    No Transactions Found
                </p>

            )}

        </div>

    );

}

export default TransactionList;
