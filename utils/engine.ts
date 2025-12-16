import { GameState, Piece, Color, PieceType, Move } from '../types';

export const INITIAL_STATE: GameState = {
  board: createInitialBoard(),
  turn: 'w',
  castling: {
    w: { k: true, q: true },
    b: { k: true, q: true },
  },
  enPassantTarget: null,
  halfMoveClock: 0,
  fullMoveNumber: 1,
  moves: [],
  isCheck: false,
  isCheckmate: false,
  isStalemate: false,
  isDraw: false,
  winner: null
};

function createInitialBoard(): (Piece | null)[] {
  const board = new Array(64).fill(null);
  const pieces: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
  
  for (let i = 0; i < 8; i++) {
    board[i] = { type: pieces[i], color: 'b' };
    board[i + 8] = { type: 'p', color: 'b' };
    board[i + 48] = { type: 'p', color: 'w' };
    board[i + 56] = { type: pieces[i], color: 'w' };
  }
  return board;
}

// Helper: 0x88 board representation style utils or just 64-array math
const ROW = (i: number) => Math.floor(i / 8);
const COL = (i: number) => i % 8;
const IDX = (r: number, c: number) => r * 8 + c;
const ON_BOARD = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;

export function getPossibleMoves(state: GameState, idx: number): Move[] {
  const piece = state.board[idx];
  if (!piece || piece.color !== state.turn) return [];

  const moves: Move[] = [];
  const { type, color } = piece;
  const r = ROW(idx);
  const c = COL(idx);
  
  // Directions
  const cardinal = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const diagonal = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const knightMoves = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  
  const addMove = (tr: number, tc: number, isEnPassant = false, isCastle = false) => {
    const toIdx = IDX(tr, tc);
    const captured = state.board[toIdx];
    
    // Logic for pawn promotion
    let promotion: PieceType | undefined = undefined;
    if (type === 'p' && (tr === 0 || tr === 7)) {
       // Just auto-queen for now in move generation, handle variants if needed
       moves.push({ from: idx, to: toIdx, piece, captured: captured || undefined, promotion: 'q', isEnPassant, san: '' });
       moves.push({ from: idx, to: toIdx, piece, captured: captured || undefined, promotion: 'r', isEnPassant, san: '' });
       moves.push({ from: idx, to: toIdx, piece, captured: captured || undefined, promotion: 'n', isEnPassant, san: '' });
       moves.push({ from: idx, to: toIdx, piece, captured: captured || undefined, promotion: 'b', isEnPassant, san: '' });
       return;
    }

    moves.push({ from: idx, to: toIdx, piece, captured: captured || undefined, isEnPassant, isCastle, san: '' });
  };

  if (type === 'p') {
    const forward = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;
    
    // Move forward 1
    if (ON_BOARD(r + forward, c) && !state.board[IDX(r + forward, c)]) {
      addMove(r + forward, c);
      // Move forward 2
      if (r === startRow && !state.board[IDX(r + forward * 2, c)]) {
        addMove(r + forward * 2, c);
      }
    }
    
    // Captures
    [[forward, -1], [forward, 1]].forEach(([dr, dc]) => {
      const nr = r + dr, nc = c + dc;
      if (ON_BOARD(nr, nc)) {
        const target = state.board[IDX(nr, nc)];
        if (target && target.color !== color) {
          addMove(nr, nc);
        }
        // En Passant
        if (state.enPassantTarget === IDX(nr, nc)) {
           // Verify en passant capture is valid
           addMove(nr, nc, true);
        }
      }
    });
  }
  
  if (type === 'n') {
    knightMoves.forEach(([dr, dc]) => {
      const nr = r + dr, nc = c + dc;
      if (ON_BOARD(nr, nc)) {
        const target = state.board[IDX(nr, nc)];
        if (!target || target.color !== color) addMove(nr, nc);
      }
    });
  }
  
  if (type === 'k') {
    [...cardinal, ...diagonal].forEach(([dr, dc]) => {
      const nr = r + dr, nc = c + dc;
      if (ON_BOARD(nr, nc)) {
        const target = state.board[IDX(nr, nc)];
        if (!target || target.color !== color) addMove(nr, nc);
      }
    });
    
    // Castling
    if (!state.isCheck) {
      const castleRights = state.castling[color];
      const row = color === 'w' ? 7 : 0;
      
      // Kingside
      if (castleRights.k && !state.board[IDX(row, 5)] && !state.board[IDX(row, 6)]) {
         // Check if squares passed through are attacked is handled in validMove filter usually, 
         // but for efficiency we can do a quick check here or let the global filter handle it.
         // Global filter checks "move result" not "path". 
         // Castling requires path not to be attacked.
         if (!isSquareAttacked(state, IDX(row, 5), color) && !isSquareAttacked(state, IDX(row, 6), color)) {
             addMove(row, 6, false, true);
         }
      }
      // Queenside
      if (castleRights.q && !state.board[IDX(row, 3)] && !state.board[IDX(row, 2)] && !state.board[IDX(row, 1)]) {
        if (!isSquareAttacked(state, IDX(row, 3), color) && !isSquareAttacked(state, IDX(row, 2), color)) {
          addMove(row, 2, false, true);
        }
      }
    }
  }
  
  if (type === 'r' || type === 'q') {
    cardinal.forEach(([dr, dc]) => {
      let nr = r + dr, nc = c + dc;
      while (ON_BOARD(nr, nc)) {
        const target = state.board[IDX(nr, nc)];
        if (!target) {
          addMove(nr, nc);
        } else {
          if (target.color !== color) addMove(nr, nc);
          break;
        }
        nr += dr; nc += dc;
      }
    });
  }
  
  if (type === 'b' || type === 'q') {
    diagonal.forEach(([dr, dc]) => {
       let nr = r + dr, nc = c + dc;
      while (ON_BOARD(nr, nc)) {
        const target = state.board[IDX(nr, nc)];
        if (!target) {
          addMove(nr, nc);
        } else {
          if (target.color !== color) addMove(nr, nc);
          break;
        }
        nr += dr; nc += dc;
      }
    });
  }

  // Filter moves that leave king in check
  return moves.filter(move => {
    const nextState = applyMove(state, move, false); // false = don't full update, just board
    return !isKingInCheck(nextState, state.turn);
  });
}

function isSquareAttacked(state: GameState, idx: number, defendColor: Color): boolean {
  const opponent = defendColor === 'w' ? 'b' : 'w';
  // Check for attacks from opponent pieces
  // We can reverse check: pretend a piece of each type is at 'idx' and see if it hits an opponent piece of that type.
  
  const r = ROW(idx), c = COL(idx);
  
  // Pawn attacks
  const pawnDir = defendColor === 'w' ? -1 : 1; // Look "up" for white means opponent pawns coming from top (-1 relative to me is actually +1 for them?) 
  // Wait: if I am white (bottom), black pawns are above (row 0-1). They attack "down" (+1). 
  // So if I am at r, I check r-1 for opponent pawns attacking me.
  const attackDir = defendColor === 'w' ? -1 : 1; // Direction opponent pawns attack FROM.
  // Actually simplest: Opponent 'b' pawns are at r-1. Opponent 'w' pawns are at r+1.
  const oppPawnRow = r + (defendColor === 'w' ? -1 : 1);
  
  if (ON_BOARD(oppPawnRow, c - 1)) {
    const p = state.board[IDX(oppPawnRow, c - 1)];
    if (p && p.color === opponent && p.type === 'p') return true;
  }
  if (ON_BOARD(oppPawnRow, c + 1)) {
    const p = state.board[IDX(oppPawnRow, c + 1)];
    if (p && p.color === opponent && p.type === 'p') return true;
  }
  
  // Knights
  const knightMoves = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  for (let [dr, dc] of knightMoves) {
    if (ON_BOARD(r+dr, c+dc)) {
      const p = state.board[IDX(r+dr, c+dc)];
      if (p && p.color === opponent && p.type === 'n') return true;
    }
  }
  
  // Slider (Rook/Queen)
  const cardinal = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (let [dr, dc] of cardinal) {
    let nr = r+dr, nc = c+dc;
    while(ON_BOARD(nr, nc)) {
      const p = state.board[IDX(nr, nc)];
      if (p) {
        if (p.color === opponent && (p.type === 'r' || p.type === 'q')) return true;
        break;
      }
      nr += dr; nc += dc;
    }
  }
  
  // Slider (Bishop/Queen)
  const diagonal = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (let [dr, dc] of diagonal) {
    let nr = r+dr, nc = c+dc;
    while(ON_BOARD(nr, nc)) {
      const p = state.board[IDX(nr, nc)];
      if (p) {
        if (p.color === opponent && (p.type === 'b' || p.type === 'q')) return true;
        break;
      }
      nr += dr; nc += dc;
    }
  }
  
  // King
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr===0 && dc===0) continue;
      if (ON_BOARD(r+dr, c+dc)) {
        const p = state.board[IDX(r+dr, c+dc)];
        if (p && p.color === opponent && p.type === 'k') return true;
      }
    }
  }
  
  return false;
}

function isKingInCheck(state: GameState, color: Color): boolean {
  const kingIdx = state.board.findIndex(p => p && p.type === 'k' && p.color === color);
  if (kingIdx === -1) return true; // Should not happen unless king captured (impossible)
  return isSquareAttacked(state, kingIdx, color);
}

// Minimal apply for validation
function applyMove(state: GameState, move: Move, fullUpdate: boolean = true): GameState {
  const nextBoard = [...state.board];
  nextBoard[move.to] = move.promotion 
    ? { type: move.promotion, color: move.piece.color } 
    : move.piece;
  nextBoard[move.from] = null;
  
  if (move.isEnPassant) {
    const captureIdx = move.to + (move.piece.color === 'w' ? 8 : -8);
    nextBoard[captureIdx] = null;
  }
  
  if (move.isCastle) {
    const row = move.piece.color === 'w' ? 7 : 0;
    if (move.to === IDX(row, 6)) { // King side
      nextBoard[IDX(row, 5)] = nextBoard[IDX(row, 7)];
      nextBoard[IDX(row, 7)] = null;
    } else if (move.to === IDX(row, 2)) { // Queen side
      nextBoard[IDX(row, 3)] = nextBoard[IDX(row, 0)];
      nextBoard[IDX(row, 0)] = null;
    }
  }

  if (!fullUpdate) {
    return { ...state, board: nextBoard };
  }
  
  // Full state update
  const nextTurn = state.turn === 'w' ? 'b' : 'w';
  const nextCastling = { ...state.castling, [state.turn]: { ...state.castling[state.turn] } };
  
  // Update castling rights
  if (move.piece.type === 'k') {
    nextCastling[state.turn].k = false;
    nextCastling[state.turn].q = false;
  }
  if (move.piece.type === 'r') {
    if (move.from === 0 || move.from === 56) nextCastling[state.turn].q = false; // Queenside rook
    if (move.from === 7 || move.from === 63) nextCastling[state.turn].k = false; // Kingside rook
  }
  // If rook is captured
  if (move.captured && move.captured.type === 'r') {
    const opp = state.turn === 'w' ? 'b' : 'w';
    if (move.to === 0 || move.to === 56) nextCastling[opp].q = false;
    if (move.to === 7 || move.to === 63) nextCastling[opp].k = false;
  }
  
  const isPawnMove = move.piece.type === 'p';
  const isCapture = !!move.captured;
  
  const nextEnPassant = (isPawnMove && Math.abs(ROW(move.from) - ROW(move.to)) === 2)
    ? (move.from + move.to) / 2
    : null;
    
  // SAN Generation (Simple)
  let san = '';
  if (move.isCastle) san = move.to > move.from ? 'O-O' : 'O-O-O';
  else {
    if (move.piece.type !== 'p') san += move.piece.type.toUpperCase();
    if (move.captured || move.isEnPassant) {
       if (move.piece.type === 'p') san += "abcdefgh"[COL(move.from)];
       san += 'x';
    }
    san += "abcdefgh"[COL(move.to)] + (8 - ROW(move.to));
    if (move.promotion) san += '=' + move.promotion.toUpperCase();
  }
  
  // Check detection for next state
  const tempState = { ...state, board: nextBoard };
  const check = isKingInCheck(tempState, nextTurn);
  if (check) san += '+';
  
  // Final Move Object with SAN
  const finalMove = { ...move, san };
  
  return {
    board: nextBoard,
    turn: nextTurn,
    castling: nextCastling,
    enPassantTarget: nextEnPassant,
    halfMoveClock: (isPawnMove || isCapture) ? 0 : state.halfMoveClock + 1,
    fullMoveNumber: state.turn === 'b' ? state.fullMoveNumber + 1 : state.fullMoveNumber,
    moves: [...state.moves, finalMove],
    isCheck: check,
    isCheckmate: false, // Calculated outside to avoid infinite recursion
    isStalemate: false,
    isDraw: false,
    winner: null
  };
}

export function makeMove(state: GameState, move: Move): GameState {
  const nextState = applyMove(state, move, true);
  
  // Check for checkmate/stalemate
  // Generate all possible moves for the next player
  let hasMoves = false;
  for (let i = 0; i < 64; i++) {
    const p = nextState.board[i];
    if (p && p.color === nextState.turn) {
      const moves = getPossibleMoves(nextState, i);
      if (moves.length > 0) {
        hasMoves = true;
        break;
      }
    }
  }
  
  if (!hasMoves) {
    if (nextState.isCheck) {
      nextState.isCheckmate = true;
      nextState.winner = state.turn; // The player who just moved won
      nextState.moves[nextState.moves.length-1].san = nextState.moves[nextState.moves.length-1].san.replace('+', '#');
    } else {
      nextState.isStalemate = true;
      nextState.isDraw = true;
    }
  }
  
  return nextState;
}