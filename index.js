const http = require("http");
const fs = require("fs");

let users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
let expenses = JSON.parse(fs.readFileSync("data.json", "utf-8"));

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  // Signup
  if (req.url === "/signup" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const newUser = JSON.parse(body);
      if (users.find(u => u.username === newUser.username)) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "User already exists" }));
      }
      newUser.id = Date.now();
      users.push(newUser);
      fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, userId: newUser.id }));
    });
  }

  // Login
  else if (req.url === "/login" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const creds = JSON.parse(body);
      const user = users.find(u => u.username === creds.username && u.password === creds.password);
      if (user) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true, userId: user.id }));
      } else {
        res.writeHead(401, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid credentials" }));
      }
    });
  }

  // Get Expenses by userId
  else if (req.url.startsWith("/expenses/") && req.method === "GET") {
    const userId = req.url.split("/")[2];
    const userExpenses = expenses.filter(e => e.userId == userId);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(userExpenses));
  }

  // Add Expense
  else if (req.url.startsWith("/expenses/") && req.method === "POST") {
    const userId = req.url.split("/")[2];
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const newExpense = JSON.parse(body);
      newExpense.amount = Number(newExpense.amount);
      newExpense.userId = userId;
      expenses.push(newExpense);
      fs.writeFileSync("data.json", JSON.stringify(expenses, null, 2));
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newExpense));
    });
  }

  // Delete Expense
  else if (req.url.startsWith("/expenses/") && req.method === "DELETE") {
    const parts = req.url.split("/");
    const userId = parts[2];
    const index = parseInt(parts[3]);
    const userExpenses = expenses.filter(e => e.userId == userId);
    const expToDelete = userExpenses[index];
    expenses = expenses.filter(e => e !== expToDelete);
    fs.writeFileSync("data.json", JSON.stringify(expenses, null, 2));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Deleted" }));
  }

  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

server.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
