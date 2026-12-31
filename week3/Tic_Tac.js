// Build a playable 3x3 tic-tac-toe game with X/O turns, winner detection, and reset.

// •
// 3x3 grid of clickable cells
// •
// Alternating X and O turns
// •
// Display whose turn it is
// •
// Detect and display the winner
// •
// Detect draw when all cells are filled
// •
// Reset button to start a new game


import React from 'react'
const { useState } = React;

const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]


function calculateWinner(LINES, board){
  for(const [a,b,c] of LINES){
    if (board[a] && board[a] === board[b] && board[a] === board[c]){
      return board[a]
    }
  }
  return null
}
  

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const handleClick = (index, e)=>{
    if(board[index] || winner){ return }
    const val = isXTurn ? 'X' : 'O'
    setIsXTurn(prev=> !prev)
    setBoard(prev=>prev.map((item, i)=> index === i ? val : item))
  }

  const winner = calculateWinner(LINES, board)

  const isDraw = !winner && board.every(cell=>cell!==null)

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Tic Tac Toe</h2>
      <p>Turn: {isXTurn ? "X" : "O"}</p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 50px)",
          gap: "4px",
          justifyContent: "center",
          alignItems: 'center'
        }}
      >
        {board.map((box, index)=><div key={index} onClick={(e) => handleClick(index, e)} style={{border: '1px solid black', width:'50px', height: '50px'}}>{box}</div>)}
      </div>
      {winner && <p>Winner!!!</p>}
       {isDraw && <p>Draw!!!</p>}
      <button style={{ marginTop: "16px" }} onClick={()=> { 
        setBoard(Array(9).fill(null))
        setIsXTurn(true)
      }}>Reset</button>
    </div>
  );
}
