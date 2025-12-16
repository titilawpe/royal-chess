import React from 'react';
import { Piece as PieceType } from '../types';
import { VECTORS } from '../constants';

interface PieceProps {
  piece: PieceType;
  className?: string;
}

export const Piece: React.FC<PieceProps> = ({ piece, className = "" }) => {
  return (
    <div className={`w-full h-full flex items-center justify-center pointer-events-none select-none ${className} 
      drop-shadow-lg filter`}
      style={{
        filter: piece.color === 'b' 
          ? 'drop-shadow(0 2px 2px rgba(0,0,0,0.5))' 
          : 'drop-shadow(0 2px 2px rgba(0,0,0,0.3))'
      }}
    >
      <svg 
        viewBox="0 0 45 45" 
        className="w-[85%] h-[85%]"
        dangerouslySetInnerHTML={{ __html: VECTORS[piece.color][piece.type] }}
      />
    </div>
  );
};