export type Color = 'w' | 'b';

export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';

export interface Piece {
  type: PieceType;
  color: Color;
}

export interface Square {
  index: number; // 0-63
  piece: Piece | null;
}

export interface Move {
  from: number;
  to: number;
  piece: Piece;
  captured?: Piece;
  promotion?: PieceType;
  isCastle?: boolean;
  isEnPassant?: boolean;
  san: string; // Standard Algebraic Notation
}

export interface GameState {
  board: (Piece | null)[];
  turn: Color;
  castling: {
    w: { k: boolean; q: boolean };
    b: { k: boolean; q: boolean };
  };
  enPassantTarget: number | null; // The square index behind the pawn
  halfMoveClock: number;
  fullMoveNumber: number;
  moves: Move[];
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isDraw: boolean;
  winner: Color | null;
}

export const STARTING_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";