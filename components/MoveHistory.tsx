import React, { useEffect, useRef } from 'react';
import { Move } from '../types';

interface MoveHistoryProps {
  moves: Move[];
}

export const MoveHistory: React.FC<MoveHistoryProps> = ({ moves }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [moves]);

  // Group moves into pairs (White, Black)
  const rows = [];
  for (let i = 0; i < moves.length; i += 2) {
    rows.push({
      num: Math.floor(i / 2) + 1,
      white: moves[i],
      black: moves[i + 1]
    });
  }

  return (
    <div className="bg-slate-800 rounded-lg p-4 shadow-xl border border-slate-700 h-full flex flex-col">
      <h3 className="text-slate-300 font-serif text-lg mb-3 border-b border-slate-700 pb-2">History</h3>
      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-2 space-y-1">
        {rows.length === 0 && <p className="text-slate-500 text-sm italic">Game started</p>}
        {rows.map((row) => (
          <div key={row.num} className="flex text-sm">
            <span className="w-8 text-slate-500 font-mono text-right mr-3">{row.num}.</span>
            <span className="w-20 text-slate-200 font-medium bg-slate-700/50 rounded px-2 mr-2">{row.white.san}</span>
            {row.black && (
              <span className="w-20 text-slate-200 font-medium bg-slate-700/50 rounded px-2">{row.black.san}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};