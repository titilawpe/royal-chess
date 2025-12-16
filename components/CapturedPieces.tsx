import React from 'react';
import { PieceType, Color, Move } from '../types';
import { VECTORS } from '../constants';

interface CapturedPiecesProps {
  moves: Move[];
  color: Color; // Color of pieces to show (meaning captured BY the opponent)
}

export const CapturedPieces: React.FC<CapturedPiecesProps> = ({ moves, color }) => {
  const captured = moves
    .filter(m => m.captured && m.captured.color === color)
    .map(m => m.captured!);

  // Sort value: Q > R > B > N > P
  const valueMap: Record<PieceType, number> = { q: 9, r: 5, b: 3, n: 3, p: 1, k: 0 };
  captured.sort((a, b) => valueMap[b.type] - valueMap[a.type]);

  // Count material advantage
  const myScore = captured.reduce((acc, p) => acc + valueMap[p.type], 0);

  return (
    <div className="h-8 flex items-center space-x-1 px-2 bg-slate-800/50 rounded-md">
      {captured.map((p, i) => (
        <div key={i} className="w-5 h-5 opacity-90">
             <svg 
                viewBox="0 0 45 45" 
                className="w-full h-full"
                dangerouslySetInnerHTML={{ __html: VECTORS[p.color][p.type] }}
             />
        </div>
      ))}
    </div>
  );
};