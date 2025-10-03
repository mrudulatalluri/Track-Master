import { type Step, type MazeStepState, type Metrics } from '../types';

export const generateMazeSteps = (initialMaze: number[][]): Step[] => {
    const steps: Step[] = [];
    let metrics: Metrics = { steps: 0, backtracks: 0 };
    const rows = initialMaze.length;
    const cols = initialMaze[0].length;
    const path: { row: number, col: number }[] = [];
    
    // Make a mutable copy of the maze to mark visited paths
    const maze = initialMaze.map(row => [...row]);

    const addStep = (
        message: string,
        currentRow: number,
        currentCol: number,
        foundPath: boolean = false
    ) => {
        metrics = { ...metrics, steps: metrics.steps + 1 };
        const state: MazeStepState = {
            maze: maze.map(row => [...row]),
            path: [...path],
            currentRow,
            currentCol,
            foundPath,
        };
        steps.push({ message, state, metrics: { ...metrics } });
    };

    function findStart() {
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (maze[r][c] === 2) {
                    return { row: r, col: c };
                }
            }
        }
        return null;
    }

    function solve(row: number, col: number): boolean {
        addStep(`Currently at (${row}, ${col}).`, row, col);

        if (row < 0 || row >= rows || col < 0 || col >= cols || maze[row][col] === 1 || maze[row][col] === 4) {
            // Out of bounds, wall, or already visited
            return false;
        }

        if (maze[row][col] === 3) {
            path.push({ row, col });
            addStep(`Found the end at (${row}, ${col})!`, row, col, true);
            return true;
        }

        // Mark as part of the path
        path.push({ row, col });
        if(maze[row][col] !== 2) maze[row][col] = 4; // Mark as visited (4)
        
        // Move Down
        addStep(`Trying to move Down from (${row}, ${col}).`, row + 1, col);
        if (solve(row + 1, col)) return true;

        // Move Right
        addStep(`Trying to move Right from (${row}, ${col}).`, row, col + 1);
        if (solve(row, col + 1)) return true;

        // Move Up
        addStep(`Trying to move Up from (${row}, ${col}).`, row - 1, col);
        if (solve(row - 1, col)) return true;

        // Move Left
        addStep(`Trying to move Left from (${row}, ${col}).`, row, col - 1);
        if (solve(row, col - 1)) return true;
        
        // Backtrack
        metrics = { ...metrics, backtracks: metrics.backtracks + 1 };
        addStep(`Dead end at (${row}, ${col}). Backtracking.`, row, col);
        path.pop();

        return false;
    }

    const start = findStart();
    if (start) {
        if (!solve(start.row, start.col)) {
             addStep(`Could not find a path.`, -1, -1, false);
        }
    } else {
        addStep('No start point found in maze.', -1, -1, false);
    }
    
    return steps;
};