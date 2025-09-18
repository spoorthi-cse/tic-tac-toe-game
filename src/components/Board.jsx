import React from "react";

export default function Board({ squares, onClick, winningLine }) {
  const renderSquare = (i) => {
    const isWinning = winningLine.includes(i);
    return (
      <button
        className={`square ${isWinning ? "winner" : ""}`}
        onClick={() => onClick(i)}
      >
        {squares[i]}
      </button>
    );
  };

  return (
    <div className="board">
      {[0, 1, 2].map((row) => (
        <div key={row} className="board-row">
          {renderSquare(row * 3)}
          {renderSquare(row * 3 + 1)}
          {renderSquare(row * 3 + 2)}
        </div>
      ))}
    </div>
  );
}
