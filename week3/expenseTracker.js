// Build an expense tracker with add/delete expenses, categories, and total calculation.

// •
// Input fields for expense description, amount, and category
// •
// Add button to add a new expense
// •
// Display list of expenses with description, amount, and category
// •
// Delete button for each expense
// •
// Show total of all expenses
// •
// Category dropdown with at least 3 options (Food, Transport, Shopping)


import React from 'react'
const { useState } = React;

const CATEGORIES = ["Food", "Transport", "Shopping", "Entertainment", "Other"];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);

  const handleExpense = ()=>{
    setExpenses(prev=>[...prev, {description: desc, Amount: amount, Category: category}])
    setDesc("")
    setAmount("")
    setCategory("")
  }

  const deleteExpense = (index)=>{
    setExpenses(prev=>prev.filter((i)=> i!== index))
  }
  const total = expenses.reduce((sum, expense)=> sum + Number(expense.Amount), 0)

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Expense Tracker</h2>
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <input type="text" value={desc} placeholder="Enter Description" onChange={(e) => setDesc(e.target.value)} />
        <input type="text" value={amount} placeholder="Enter Amount" onChange={(e) => setAmount(e.target.value)} />
        <select value={category} onChange={(e)=> setCategory(e.target.value)}>
        <option value="">Select Category</option>
        {CATEGORIES.map(category=>(
          <option value={category}>{category}</option>
        ))}
        </select>
        <button onClick={()=> {handleExpense()}}>Add Expense</button>
        
      </div>
      <ul>{
        expenses.map((exp, index)=>(
          <div style={{display: 'flex'}}>
          <p>{exp.description}</p>
          <p>{exp.Amount}</p>
          <p>{exp.Category}</p>
          <button onClick={()=> {deleteExpense(exp, index)}}>Delete Expense</button>
          </div>
        ))
      }</ul>
      <p style={{ fontWeight: "bold" }}>Total: ${total}</p>
    </div>
  );
}
