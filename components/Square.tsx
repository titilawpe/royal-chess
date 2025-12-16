import React from 'react';
import { Piece } from './Piece';
import { Piece as PieceModel } from '../types';

interface SquareProps {
  index: number;
  piece: PieceModel | null;
  isDark: boolean;
  isSelected: boolean;
  isLastMove: boolean;
  isPossibleMove: boolean;
  isCapture: boolean;
  isCheck: boolean;
  onClick: () => void;
}

export const Square: React.FC<SquareProps> = ({
  index,
  piece,
  isDark,
  isSelected,
  isLastMove,
  isPossibleMove,
  isCapture,
  isCheck,
  onClick
}) => {
  const rank = 8 - Math.floor(index / 8);
  const file = "abcdefgh"[index % 8];
  
  // Color Palette
  const baseClass = isDark ? "bg-[#2d5a47]" : "bg-[#ececd0]"; // Deep Emerald vs Ivory
  
  let overlayClass = "";
  if (isSelected) overlayClass = "bg-yellow-400/60 shadow-[inset_0_0_15px_rgba(250,204,21,0.6)]";
  else if (isCheck) overlayClass = "bg-red-600/70 shadow-[inset_0_0_20px_rgba(220,38,38,0.8)]";
  else if (isLastMove) overlayClass = "bg-yellow-200/40";
  
  return (
    <div 
      onClick={onClick}
      className={`relative w-full pb-[100%] ${baseClass} ${overlayClass} 
        transition-all duration-200 cursor-pointer overflow-hidden
        ${isSelected ? 'ring-2 ring-yellow-300 z-10' : ''}
      `}
    >
      {/* Coordinates */}
      {index % 8 === 0 && (
        <span className={`absolute top-0.5 left-1 text-[10px] font-bold ${isDark ? "text-[#ececd0]" : "text-[#2d5a47]"}`}>
          {rank}
        </span>
      )}
      {index >= 56 && (
        <span className={`absolute bottom-0.5 right-1 text-[10px] font-bold ${isDark ? "text-[#ececd0]" : "text-[#2d5a47]"}`}>
          {file}
        </span>
      )}

      {/* Move Indicator */}
      {isPossibleMove && !isCapture && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="w-4 h-4 rounded-full bg-black/20" />
        </div>
      )}
      
      {/* Capture Indicator */}
      {isCapture && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="absolute inset-0 border-[6px] border-black/20 rounded-full scale-90" />
        </div>
      )}

      {/* Piece Layer */}
      <div className="absolute inset-0 z-30 flex items-center justify-center">
        {piece && <Piece piece={piece} />}
      </div>
    </div>
  );
};