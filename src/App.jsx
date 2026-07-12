import { useState } from 'react'
import './App.css'

const PLAYERS = {
  pikachu: { emoji: '⚡', name: 'Pikachu' },
  charizard: { emoji: '🔥', name: 'Charizard' },
}

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value ? PLAYERS[value].emoji : ''}
    </button>
  )
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [isPikachuNext, setIsPikachuNext] = useState(true)

  const winner = getWinner(squares)
  const isDraw = !winner && squares.every(Boolean)
  const currentPlayer = isPikachuNext ? 'pikachu' : 'charizard'

  function handleSquareClick(i) {
    if (squares[i] || winner) return
    const next = squares.slice()
    next[i] = currentPlayer
    setSquares(next)
    setIsPikachuNext(!isPikachuNext)
  }

  function handleReset() {
    setSquares(Array(9).fill(null))
    setIsPikachuNext(true)
  }

  let status
  if (winner) {
    status = `${PLAYERS[winner].emoji} ${PLAYERS[winner].name} wins!`
  } else if (isDraw) {
    status = "It's a draw!"
  } else {
    status = `${PLAYERS[currentPlayer].emoji} ${PLAYERS[currentPlayer].name}'s turn`
  }

  return (
    <div className="app">
      <h1>Pokémon Tic-Tac-Toe</h1>
      <p className="status">{status}</p>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} value={value} onClick={() => handleSquareClick(i)} />
        ))}
      </div>
      <button className="reset" onClick={handleReset}>
        New Game
      </button>
    </div>
  )
}
