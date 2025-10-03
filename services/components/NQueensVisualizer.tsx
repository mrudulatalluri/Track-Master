import React from 'react';
import { type Step, type NQueensStepState } from '../types';

interface NQueensVisualizerProps {
    step: Step;
    size: number;
    statusMessage: string;
}

const QueenIcon: React.FC<{ isSolution: boolean }> = ({ isSolution }) => (
    <span 
        className={`text-2xl md:text-3xl lg:text-4xl leading-none transition-all duration-300 ${isSolution ? 'transform scale-110 text-yellow-300 drop-shadow-[0_0_6px_rgba(253,224,71,0.7)]' : 'text-brand-text-heading'}`} 
        role="img" 
        aria-label="queen"
    >
        ♕
    </span>
);

export const NQueensVisualizer: React.FC<NQueensVisualizerProps> = ({ step, size, statusMessage }) => {
    const state = step.state as NQueensStepState;
    const { queens, currentRow, checkingCol, isSafe, isSolution } = state;

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-3xl font-bold text-brand-text-heading mb-2">N-Queens Problem</h1>
            <p className="text-brand-text-secondary mb-6">{statusMessage}</p>
            <div className={`bg-brand-sidebar p-2 rounded-lg shadow-2xl transition-all duration-500 ${isSolution ? 'shadow-lg shadow-yellow-400/20' : ''}`}>
                <div
                    className="grid border border-brand-secondary"
                    style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
                >
                    {Array.from({ length: size * size }).map((_, index) => {
                        const row = Math.floor(index / size);
                        const col = index % size;
                        
                        const isLightSquare = (row + col) % 2 === 0;
                        const hasQueen = queens[row] === col;
                        const isChecking = row === currentRow && col === checkingCol;

                        // Base classes for each chessboard cell
                        const baseClasses = "w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 flex items-center justify-center relative";
                        
                        // Determine background color using the app's theme
                        const bgColor = isLightSquare ? 'bg-brand-surface' : 'bg-brand-secondary';

                        // Determine the highlight for the cell currently being evaluated
                        let highlightOverlay = null;
                        if (isChecking && !hasQueen && !isSolution) {
                            // A "decided" step is one where the safety has been determined.
                            const isDecided = step.message.includes('is safe') || step.message.includes('is not safe');
                            
                            if (isDecided) {
                                // Green for safe, Red for unsafe
                                highlightOverlay = (
                                    <div className={`absolute inset-0 rounded-sm animate-pulse ${isSafe ? 'bg-brand-success/50' : 'bg-brand-error/50'}`}></div>
                                );
                            } else { 
                                // Primary color for "trying" state
                                highlightOverlay = (
                                    <div className="absolute inset-0 bg-brand-primary/50 rounded-sm animate-pulse"></div>
                                );
                            }
                        }

                        return (
                            <div
                                key={index}
                                className={`${baseClasses} ${bgColor}`}
                            >
                                {hasQueen && <QueenIcon isSolution={isSolution} />}
                                {highlightOverlay}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};