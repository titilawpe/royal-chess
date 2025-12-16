import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Move, Square as SquareType } from './types';
import { INITIAL_STATE, getPossibleMoves, makeMove } from './utils/engine';
import { Square } from './components/Square';
import { MoveHistory } from './components/MoveHistory';
import { CapturedPieces } from './components/CapturedPieces';
import { playMoveSound, playCaptureSound, playCheckSound, playGameStartSound } from './utils/sound';
import { RotateCcw, Undo2, Trophy } from 'lucide-react';

export default function App() {
  const [game, setGame] = useState<GameState>(INITIAL_STATE);
  const [selectedSquare, setSelectedSquare] = useState<number | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<Move[]>([]);
  const [gameHistory, setGameHistory] = useState<GameState[]>([INITIAL_STATE]);

  useEffect(() => {
    // Prevent default context menu
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const handleSquareClick = (index: number) => {
    if (game.isCheckmate || game.isStalemate) return;

    // If square is a possible move destination, make move
    const move = possibleMoves.find(m => m.to === index);
    
    if (move) {
      const nextGame = makeMove(game, move);
      setGame(nextGame);
      setGameHistory(prev => [...prev, nextGame]);
      setSelectedSquare(null);
      setPossibleMoves([]);
      
      // Sounds
      if (nextGame.isCheckmate || nextGame.isCheck) playCheckSound();
      else if (move.captured) playCaptureSound();
      else playMoveSound();
      
      return;
    }

    // Otherwise, select piece
    const piece = game.board[index];
    if (piece && piece.color === game.turn) {
      if (selectedSquare === index) {
        setSelectedSquare(null);
        setPossibleMoves([]);
      } else {
        setSelectedSquare(index);
        const moves = getPossibleMoves(game, index);
        setPossibleMoves(moves);
      }
    } else {
      // Deselect if clicking empty or opponent
      setSelectedSquare(null);
      setPossibleMoves([]);
    }
  };

  const handleUndo = () => {
    if (gameHistory.length > 1) {
      const newHistory = gameHistory.slice(0, -1);
      setGame(newHistory[newHistory.length - 1]);
      setGameHistory(newHistory);
      setSelectedSquare(null);
      setPossibleMoves([]);
    }
  };

  const handleRestart = () => {
    setGame(INITIAL_STATE);
    setGameHistory([INITIAL_STATE]);
    setSelectedSquare(null);
    setPossibleMoves([]);
    playGameStartSound();
  };

  // UI Helpers
  const statusText = game.isCheckmate 
    ? `Checkmate! ${game.winner === 'w' ? 'White' : 'Black'} Wins!`
    : game.isStalemate 
      ? "Stalemate! It's a draw."
      : game.isCheck 
        ? `${game.turn === 'w' ? 'White' : 'Black'} is in Check!`
        : `${game.turn === 'w' ? 'White' : 'Black'}'s Turn`;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Panel - Game Info & Captures (Mobile: Top) */}
        <div className="lg:col-span-3 flex flex-col space-y-4 order-2 lg:order-1">
           <div className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 text-center">
              <h1 className="text-3xl font-serif text-amber-500 mb-2">Royal Chess</h1>
              <div className={`mt-4 px-4 py-2 rounded-lg font-semibold text-lg transition-colors duration-300
                ${game.isCheckmate ? 'bg-amber-500 text-slate-900' : 
                  game.isCheck ? 'bg-red-500/20 text-red-200 border border-red-500/50' : 
                  'bg-slate-700 text-slate-200'}`}>
                {statusText}
              </div>
           </div>
           
           <div className="flex-1 bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 flex flex-col justify-center space-y-6">
              {/* Player Black Info */}
              <div className="space-y-2">
                 <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-black border-2 border-slate-600"></div>
                        <span className="text-slate-300 font-medium">Black</span>
                    </div>
                    {game.turn === 'b' && !game.isGameOver && <span className="animate-pulse text-xs text-amber-400 font-bold">THINKING</span>}
                 </div>
                 <CapturedPieces moves={game.moves} color='w' />
              </div>

              <div className="h-px bg-slate-700"></div>

              {/* Player White Info */}
               <div className="space-y-2">
                 <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-600"></div>
                        <span className="text-slate-300 font-medium">White</span>
                    </div>
                    {game.turn === 'w' && !game.isGameOver && <span className="animate-pulse text-xs text-amber-400 font-bold">THINKING</span>}
                 </div>
                 <CapturedPieces moves={game.moves} color='b' />
              </div>
           </div>
        </div>

        {/* Center - Board */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative p-3 bg-slate-800 rounded-lg shadow-2xl border-4 border-slate-700">
             <div className="grid grid-cols-8 gap-0 border-4 border-emerald-950 w-[85vw] h-[85vw] max-w-[600px] max-h-[600px] select-none">
                {game.board.map((piece, i) => (
                  <Square 
                    key={i}
                    index={i}
                    piece={piece}
                    isDark={(Math.floor(i / 8) + (i % 8)) % 2 === 1}
                    isSelected={selectedSquare === i}
                    isLastMove={game.moves.length > 0 && 
                      (game.moves[game.moves.length-1].from === i || game.moves[game.moves.length-1].to === i)}
                    isPossibleMove={possibleMoves.some(m => m.to === i)}
                    isCapture={possibleMoves.some(m => m.to === i && game.board[i] !== null)}
                    isCheck={piece?.type === 'k' && piece?.color === game.turn && game.isCheck}
                    onClick={() => handleSquareClick(i)}
                  />
                ))}
             </div>
             {game.isGameOver && (
               <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 rounded-lg backdrop-blur-sm">
                  <div className="bg-slate-800 p-8 rounded-2xl border-2 border-amber-500 shadow-2xl text-center transform scale-110">
                     <Trophy className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                     <h2 className="text-2xl font-bold text-white mb-2">Game Over</h2>
                     <p className="text-slate-300 mb-6">{statusText}</p>
                     <button 
                       onClick={handleRestart}
                       className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-2 px-6 rounded-full transition-colors"
                     >
                       Play Again
                     </button>
                  </div>
               </div>
             )}
          </div>
        </div>

        {/* Right Panel - History & Controls */}
        <div className="lg:col-span-3 flex flex-col space-y-4 order-3 h-[600px]">
          <MoveHistory moves={game.moves} />
          
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleUndo}
              disabled={gameHistory.length <= 1 || game.isGameOver}
              className="flex items-center justify-center space-x-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-4 rounded-xl transition-all active:scale-95 shadow-lg border-b-4 border-slate-900 active:border-b-0 active:translate-y-1"
            >
              <Undo2 className="w-5 h-5" />
              <span>Undo</span>
            </button>
            <button 
              onClick={handleRestart}
              className="flex items-center justify-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white p-4 rounded-xl transition-all active:scale-95 shadow-lg border-b-4 border-amber-800 active:border-b-0 active:translate-y-1"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}