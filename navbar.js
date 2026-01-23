import React from "react";
import { Link } from "react-router-dom";

function Navbar({ onLogout }) {
  return (
    <nav>
      <Link to="/add">Add Expense</Link> | 
      <Link to="/list">View Expenses</Link> | 
      <Link to="/summary">Summary</Link> | 
      <button onClick={onLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;
