import React, { useEffect, useState } from "react";

function Summary({ userId }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/expenses/${userId}`)
      .then(res => res.json())
      .then(data => setExpenses(data));
  }, [userId]);

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div>
      <h2>Summary</h2>
      <p>Total Spent: ₹{total}</p>
      <p>Number of Expenses: {expenses.length}</p>
    </div>
  );
}

export default Summary;
