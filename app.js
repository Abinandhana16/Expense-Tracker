let userId = localStorage.getItem("userId");

// Show login or dashboard
if (userId) {
  showDashboard();
} else {
  showLogin();
}

function showLogin() {
  document.getElementById("login-page").style.display = "block";
  document.getElementById("signup-page").style.display = "none";
  document.getElementById("dashboard").style.display = "none";
}

function showSignup() {
  document.getElementById("login-page").style.display = "none";
  document.getElementById("signup-page").style.display = "block";
  document.getElementById("dashboard").style.display = "none";
}

function showDashboard() {
  document.getElementById("login-page").style.display = "none";
  document.getElementById("signup-page").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  loadExpenses();
}

// Login
function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  fetch("http://localhost:5000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        localStorage.setItem("userId", data.userId);
        userId = data.userId;
        showDashboard();
      } else {
        alert(data.error);
      }
    });
}

// Signup
function signup() {
  const username = document.getElementById("signup-username").value;
  const password = document.getElementById("signup-password").value;

  fetch("http://localhost:5000/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert("Signup successful! Please login.");
        showLogin();
      } else {
        alert(data.error);
      }
    });
}

// Logout
function logout() {
  localStorage.removeItem("userId");
  userId = null;
  showLogin();
}

// Add Expense
function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  if (!title || !amount) {
    alert("Fill all fields!");
    return;
  }

  fetch(`http://localhost:5000/expenses/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, amount, category })
  })
    .then(res => res.json())
    .then(() => {
      loadExpenses();
      document.getElementById("title").value = "";
      document.getElementById("amount").value = "";
      document.getElementById("category").value = "Groceries";
    });
}

// Load Expenses
function loadExpenses() {
  fetch(`http://localhost:5000/expenses/${userId}`)
    .then(res => res.json())
    .then(expenses => {
      const list = document.getElementById("expense-list");
      list.innerHTML = "";
      let total = 0;

      expenses.forEach((exp, index) => {
        const li = document.createElement("li");
        li.textContent = `${exp.title} - ₹${exp.amount} (${exp.category})`;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("btn", "danger");
        delBtn.onclick = () => deleteExpense(index);
        li.appendChild(delBtn);

        list.appendChild(li);
        total += Number(exp.amount);
      });

      document.getElementById("total").textContent = total;
    });
}

// Delete Expense
function deleteExpense(index) {
  fetch(`http://localhost:5000/expenses/${userId}/${index}`, {
    method: "DELETE"
  })
    .then(() => loadExpenses());
}
