import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [status, setStatus] = useState("Your turn (O)");

  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const checkWinner = (brd) => {
    for (let [a,b,c] of winningCombos) {
      if (brd[a] && brd[a] === brd[b] && brd[a] === brd[c]) return brd[a];
    }
    return brd.includes("") ? null : "Draw";
  };

  // Minimax algorithm
  const minimax = (newBoard, player) => {
    const availSpots = newBoard.map((v,i) => v === "" ? i : null).filter(v => v !== null);
    const winner = checkWinner(newBoard);
    if (winner === "X") return { score: 10 };
    if (winner === "O") return { score: -10 };
    if (availSpots.length === 0) return { score: 0 };

    const moves = [];

    for (let i = 0; i < availSpots.length; i++) {
      const move = {};
      move.index = availSpots[i];
      newBoard[availSpots[i]] = player;

      if (player === "X") {
        const result = minimax(newBoard, "O");
        move.score = result.score;
      } else {
        const result = minimax(newBoard, "X");
        move.score = result.score;
      }

      newBoard[availSpots[i]] = "";
      moves.push(move);
    }

    let bestMove;
    if (player === "X") {
      let bestScore = -Infinity;
      for (let i = 0; i < moves.length; i++) {
        if (moves[i].score > bestScore) {
          bestScore = moves[i].score;
          bestMove = moves[i];
        }
      }
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < moves.length; i++) {
        if (moves[i].score < bestScore) {
          bestScore = moves[i].score;
          bestMove = moves[i];
        }
      }
    }
    return bestMove;
  };

  const aiMove = (brd) => {
    const move = minimax(brd, "X");
    brd[move.index] = "X";
    return brd;
  };

  const handleClick = (i) => {
    if (board[i] !== "" || status.includes("wins") || status === "It's a draw!") return;
    let newBoard = [...board];
    newBoard[i] = "O";
    let result = checkWinner(newBoard);
    if (result) {
      setBoard(newBoard);
      setStatus(result === "Draw" ? "It's a draw!" : result + " wins!");
      return;
    }
    newBoard = aiMove(newBoard);
    result = checkWinner(newBoard);
    setBoard(newBoard);
    if (result) {
      setStatus(result === "Draw" ? "It's a draw!" : result + " wins!");
    } else {
      setStatus("Your turn (O)");
    }
  };

  return (
    <div className="App">
      <h1>Tic Tac Toe AI</h1>
      <div className="board">
        {board.map((cell,i) => (
          <button key={i} className="cell" onClick={() => handleClick(i)}>
            {cell}
          </button>
        ))}
      </div>
      <h2>{status}</h2>
      <button 
        onClick={() => { setBoard(Array(9).fill("")); setStatus("Your turn (O)"); }}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          fontSize: "1rem",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "#4facfe",
          color: "white",
          cursor: "pointer",
          boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
        }}
      >
        Restart
      </button>
    </div>
  );
}

export default App;

