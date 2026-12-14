import { type Chess, type Piece, type Square } from "chess.js";
import { type Ref } from "react";

const files = "abcdefgh";
const pieceNames = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" } as const;
const pieceSymbols = {
  w: { p: "♙", n: "♘", b: "♗", r: "♖", q: "♕", k: "♔" },
  b: { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" },
} as const;

type ChessBoardProps = {
  position: Chess;
  label: string;
  lastMove?: { from: Square; to: Square } | null;
  selected?: Square | null;
  legalMoves?: ReadonlySet<Square>;
  interactive?: boolean;
  onSquareClick?: (square: Square) => void;
  boardRef?: Ref<HTMLDivElement>;
};

function squareLabel(square: Square, piece: Piece | null) {
  if (!piece) return `${square}, empty`;
  return `${square}, ${piece.color === "w" ? "cream" : "brown"} ${pieceNames[piece.type]}`;
}

export default function ChessBoard({ position, label, lastMove, selected, legalMoves, interactive = false, onSquareClick, boardRef }: ChessBoardProps) {
  return <div ref={boardRef} className="chess-board" role="group" aria-label={label} data-fen={position.fen()}>
    {position.board().flatMap((row, rowIndex) => row.map((piece, columnIndex) => {
      const square = `${files[columnIndex]}${8 - rowIndex}` as Square;
      const isDark = (rowIndex + columnIndex) % 2 === 1;
      const wasLastMove = lastMove?.from === square || lastMove?.to === square;
      return <button
        type="button"
        key={square}
        data-square={square}
        className={`chess-square ${isDark ? "dark" : "light"} ${piece ? "occupied" : ""} ${selected === square ? "selected" : ""} ${legalMoves?.has(square) ? "legal" : ""} ${wasLastMove ? "last-move" : ""}`}
        aria-label={squareLabel(square, piece)}
        aria-pressed={interactive ? selected === square : undefined}
        onClick={interactive ? () => onSquareClick?.(square) : undefined}
        disabled={!interactive}
      >
        {piece && <span className={`chess-piece ${piece.color === "w" ? "cream-piece" : "brown-piece"}`} aria-hidden="true">{pieceSymbols[piece.color][piece.type]}</span>}
        {columnIndex === 0 && <span className="board-rank" aria-hidden="true">{8 - rowIndex}</span>}
        {rowIndex === 7 && <span className="board-file" aria-hidden="true">{files[columnIndex]}</span>}
      </button>;
    }))}
  </div>;
}
