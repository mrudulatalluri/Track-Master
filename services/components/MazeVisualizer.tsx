import React from 'react';
import { type Step, type MazeStepState } from '../types';
import { Icon } from './Icon';

interface MazeVisualizerProps {
    step: Step;
    maze: number[][];
    statusMessage: string;
}

const getCellContent = (cellValue: number) => {
    switch (cellValue) {
        case 2: return <Icon name="pin" className="w-5 h-5 text-green-400" />;
        case 3: return <Icon name="flag" className="w-5 h-5 text-red-500" />;
        default: return null;
    }
}

export const MazeVisualizer: React.FC<MazeVisualizerProps> = ({ step, maze: initialMaze, statusMessage }) => {
    const state = step.state as MazeStepState;
    const { maze, path, currentRow, currentCol, foundPath } = state;
    const size = maze.length;

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-3xl font-bold text-brand-text-heading mb-2">Maze Solver</h1>
            <p className="text-brand-text-secondary mb-6">{statusMessage}</p>
            <div className="bg-brand-sidebar p-2 rounded-lg shadow-2xl">
                <div
                    className="grid"
                    style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
                >
                    {maze.map((row, r) =>
                        row.map((cell, c) => {
                            const isPath = path.some(p => p.row === r && p.col === c);
                            const isCurrent = r === currentRow && c === currentCol;

                            let cellClass = "w-8 h-8 md:w-10 md:h-10 flex items-center justify-center transition-colors duration-300 relative";

                            if (cell === 1) { // Wall
                                cellClass += " bg-brand-secondary";
                            } else if (isPath) { // On the current (or final) path
                                cellClass += foundPath ? " bg-brand-success" : " bg-brand-primary";
                            } else if (cell === 4) { // Visited but is a dead end
                                cellClass += " bg-purple-900/60";
                            } else { // Unvisited path
                                cellClass += " bg-brand-surface";
                            }
                            
                            return (
                                <div key={`${r}-${c}`} className={cellClass}>
                                    {isCurrent && !foundPath && (
                                        <div className="absolute inset-1 rounded-full bg-yellow-400 animate-pulse"></div>
                                    )}
                                    {/* Use initial maze to always render start/end points */}
                                    {getCellContent(initialMaze[r][c])}
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};