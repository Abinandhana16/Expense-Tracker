import React, { useState } from "react";

function AddExpense({ userId }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/expenses/${userId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, amount, category })
    });
    await res.json();
    alert("Expense added!");
    setTitle(""); setAmount(""); setCategory("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Expense</h2>
      <input type="text" placeholder="Title" value={title}
             onChange={(e) => setTitle(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount}
             onChange={(e) => setAmount(e.target.value)} />
      <input type="text" placeholder="Category" value={category}
             onChange={(e) => setCategory(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddExpense;
