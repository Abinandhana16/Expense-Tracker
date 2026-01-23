import React, { useEffect, useState } from "react";

function ExpenseList({ userId }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/expenses/${userId}`)
      .then(res => res.json())
      .then(data => setExpenses(data));
  }, [userId]);

  const deleteExpense = async (index) => {
    await fetch(`http://localhost:5000/expenses/${userId}/${index}`, { method: "DELETE" });
    setExpenses(expenses.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Expense List</h2>
      <ul>
        {expenses.map((exp, i) => (
          <li key={i}>
            {exp.title} - ₹{exp.amount} ({exp.category})
            <button onClick={() => deleteExpense(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
