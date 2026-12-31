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

const DATA = [
  { name: "Alice", age: 28, score: 92 },
  { name: "Bob", age: 34, score: 78 },
  { name: "Charlie", age: 22, score: 95 },
  { name: "Diana", age: 31, score: 88 },
  { name: "Edward", age: 25, score: 71 },
];

export default function App() {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  const headers = Object.keys(DATA[0])

  const handleSort = (key)=>{
    if(key === sortKey){
      setSortDir(prev=> prev === 'asc' ? 'desc' : 'asc')
    }else{
    setSortKey(key)
    setSortDir("asc")
    }
    
  }

  const sortedData = sortKey ?  [...DATA].sort((a,b)=>{
    const compared = sortKey === 'name' ? a[sortKey].localeCompare(b[sortKey]): a[sortKey] - b[sortKey]

    return sortDir === 'asc' ? compared : -compared
  }) : DATA

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sortable Table</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
        <tr>
         {headers.map(thead=>(
           <td onClick={()=>handleSort(thead)}>
           <span>{thead.charAt(0).toUpperCase() + thead.slice(1,thead.length)}</span>
            {thead === sortKey && <span>{sortDir === 'asc' ? " ▲" : " ▼"}</span>}
          </td>
          ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map(item=>(
            <tr>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
