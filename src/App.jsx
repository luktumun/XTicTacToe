import React,{ useState } from "react";

const WINNING_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const EMPTY_BOARD = () => Array(9).fill(null);

function findWinningPattern(board) {
  return WINNING_PATTERNS.find(([first, second, third]) => (
    board[first] && board[first] === board[second] && board[first] === board[third]
  ));
}

function ScoreCard({ label, score, className }) {
  return (
    <div className={`score-card ${className}`}>
      <span className="score-label">{label}</span>
      <span className="score-value">{score}</span>
    </div>
  );
}

export default function App() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [roundResult, setRoundResult] = useState(null);
  const [winningCells, setWinningCells] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  function handleCellClick(index) {
    if (board[index] || roundResult) return;

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);

    const winningPattern = findWinningPattern(nextBoard);
    if (winningPattern) {
      setRoundResult(currentPlayer);
      setWinningCells(winningPattern);
      setScores((currentScores) => ({
        ...currentScores,
        [currentPlayer]: currentScores[currentPlayer] + 1,
      }));
      return;
    }

    if (nextBoard.every(Boolean)) {
      setRoundResult("draw");
      setScores((currentScores) => ({
        ...currentScores,
        draws: currentScores.draws + 1,
      }));
      return;
    }

    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  }

  function restartRound() {
    setBoard(EMPTY_BOARD());
    setCurrentPlayer("X");
    setRoundResult(null);
    setWinningCells([]);
  }

  function resetAll() {
    restartRound();
    setScores({ X: 0, O: 0, draws: 0 });
  }

  let statusMessage = `Player ${currentPlayer}'s turn`;
  if (roundResult === "draw") statusMessage = "It's a draw!";
  if (roundResult === "X" || roundResult === "O") {
    statusMessage = `Player ${roundResult} wins!`;
  }

  return (
    <main className="page-shell">
      <section className="game-card" aria-labelledby="game-title">
        <header className="game-header">
          <div className="eyebrow">THE CLASSIC GAME</div>
          <h1 id="game-title">Tic-Tac-Toe</h1>
          <p>Three in a row takes the round.</p>
        </header>

        <section className="scoreboard" aria-label="Scoreboard">
          <ScoreCard label="Player X" score={scores.X} className="score-x" />
          <ScoreCard label="Draws" score={scores.draws} className="score-draws" />
          <ScoreCard label="Player O" score={scores.O} className="score-o" />
        </section>

        <div
          className={`turn-status ${roundResult ? "round-finished" : ""}`}
          role="status"
          aria-live="polite"
        >
          <span className="status-dot" aria-hidden="true" />
          {statusMessage}
        </div>

        <div className="board" role="grid" aria-label="Tic-Tac-Toe board">
          {board.map((value, index) => (
            <button
              className={[
                "cell",
                value ? `cell-${value.toLowerCase()}` : "",
                winningCells.includes(index) ? "winning-cell" : "",
              ].filter(Boolean).join(" ")}
              type="button"
              role="gridcell"
              aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}${value ? `, ${value}` : ", empty"}`}
              disabled={Boolean(value || roundResult)}
              key={index}
              onClick={() => handleCellClick(index)}
            >
              {value}
            </button>
          ))}
        </div>

        <div className="actions">
          <button className="primary-button" type="button" onClick={restartRound}>
            {roundResult ? "Play Again" : "Restart Round"}
          </button>
          <button className="reset-button" type="button" onClick={resetAll}>
            Reset All
          </button>
        </div>
      </section>
      <footer>TAKE TURNS. HAVE FUN.</footer>
    </main>
  );
}
