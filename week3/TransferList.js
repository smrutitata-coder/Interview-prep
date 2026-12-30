// Build two lists where selected items can be moved between them using transfer buttons.

// •
// Two lists displayed side by side
// •
// Items in each list are selectable (checkbox or click to highlight)
// •
// Button to move selected items from left to right
// •
// Button to move selected items from right to left
// •
// Items removed from source list after transfer
// •
// Start with some items in the left list

import React from 'react'
const { useState } = React;

const INITIAL_LEFT = ["HTML", "CSS", "JavaScript", "TypeScript", "React"];
const INITIAL_RIGHT = ["Node.js", "Express"];

export default function App() {
  const [left, setLeft] = useState(INITIAL_LEFT);
  const [right, setRight] = useState(INITIAL_RIGHT);
  const [selectedLeft, setSelectedLeft] = useState([]);
  const [selectedRight, setSelectedRight] = useState([]);

  const handleCheck = (setSelected, item)=>{
      setSelected(prev=> prev.includes(item) ? prev.filter(x => x !== item) :[...prev, item] ) 
  }

  const moveRight = ()=>{
    setRight(prev=>[...prev, ...selectedLeft])
    setLeft(prev => prev.filter(x => !selectedLeft.includes(x)))
     setSelectedLeft([]);  
  }

    const moveLeft = ()=>{
    setLeft(prev=>[...prev, ...selectedRight])
    setRight(prev => prev.filter(x => !selectedRight.includes(x)))
    setSelectedRight([]);  
  }


  return (
    <div style={{ padding: "20px" }}>
      <h2>Transfer List</h2>
      <div style={{ display: "flex", gap: "100px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", border: '1px solid black', padding: '20px' }}>
          {left.map((item) => (
            <div key={item}><p><input type="checkbox" value={selectedLeft.includes(item)} onChange={(e)=> handleCheck(setSelectedLeft,item)} />{item}</p></div>
          ))}
        </div>
        <button onClick={()=> moveRight()}>&gt;</button>
        <button onClick={()=> moveLeft()}>&lt;</button>

         <div style={{ display: "flex", flexDirection: "column", border: '1px solid black', padding: '20px' }}>
          {right.map((item) => (
            <div key={item}><p><input type="checkbox" value={selectedRight.includes(item)} onChange={(e)=> handleCheck(setSelectedRight, item)} />{item}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}