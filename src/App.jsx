import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  function addTransaction() {
    if (
      description.trim() === "" ||
      amount === "" ||
      Number(amount) <= 0
    ) {
      alert("Please enter valid details");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description: description,
      amount: Number(amount),
      type: type
    };

    setTransactions([...transactions, newTransaction]);

    setDescription("");
    setAmount("");
    setType("income");
  }
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = totalIncome - totalExpenses;
  function clearAllTransactions() {
    setTransactions([]);
    localStorage.removeItem("transactions");
  }

  return (
    <div className="app-container">
      <h1>Expense Tracker</h1>
      <p>Manage your income and expenses</p>

      <div className="balance-card">
        <h3>Available Balance</h3>
        <h2>₹{balance.toFixed(2)}</h2>      </div>

      <div className="form-section">
        <h3>Add Transaction</h3>

        <input
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button onClick={addTransaction}>
          Add Transaction
        </button>
      </div>

      <div className="summary">
        <div className="income-card">
          <h3>Total Income</h3>
          <h2>₹{totalIncome.toFixed(2)}</h2>        </div>

        <div className="expense-card">
          <h3>Total Expenses</h3>
          <h2>₹{totalExpenses.toFixed(2)}</h2>        </div>
      </div>

      <div className="transaction-section">
        <h3>Transaction History</h3>

      </div>

      {transactions.length === 0 ? (
        <p>No transactions yet</p>
      ) : (
        transactions.map((item) => (
          <div className="transaction-item" key={item.id}>
            <span>{item.description}</span>

            <span className={item.type}>
              {item.type === "income" ? "+" : "-"}₹
              {item.amount}
            </span>

          </div>
          
        ))
      )}
      {transactions.length > 0 && (
       <button className="clear-btn" onClick={clearAllTransactions}>
          Clear All
        </button>
      )}
    </div>

  );
}

export default App;
