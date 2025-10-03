
import { type Step, type NQueensStepState, type Metrics } from '../types';

export const generateNQueensSteps = (size: number): Step[] => {
    const steps: Step[] = [];
    let metrics: Metrics = { steps: 0, backtracks: 0 };
    const queens: number[] = Array(size).fill(-1);

    const addStep = (
        message: string,
        currentRow: number,
        checkingCol: number,
        isSafe: boolean,
        isSolution: boolean = false
    ) => {
        metrics = { ...metrics, steps: metrics.steps + 1 };
        const state: NQueensStepState = {
            queens: [...queens],
            currentRow,
            isSafe,
            isSolution,
            checkingCol
        };
        steps.push({ message, state, metrics: { ...metrics } });
    };

    function isSafe(row: number, col: number): boolean {
        for (let i = 0; i < row; i++) {
            if (queens[i] === col || Math.abs(queens[i] - col) === Math.abs(i - row)) {
                return false;
            }
        }
        return true;
    }

    function solve(row: number): boolean {
        if (row === size) {
            addStep(`Solution found!`, row - 1, queens[row-1], true, true);
            return true;
        }

        for (let col = 0; col < size; col++) {
            addStep(`Trying to place queen at row ${row}, col ${col}.`, row, col, false);
            if (isSafe(row, col)) {
                addStep(`Position (${row}, ${col}) is safe. Placing queen.`, row, col, true);
                queens[row] = col;
                if (solve(row + 1)) {
                    // This path leads to a solution, but we stop at the first one.
                    return true; 
                }
                
                // Backtrack
                metrics = { ...metrics, backtracks: metrics.backtracks + 1 };
                addStep(`Backtracking from row ${row}. Removing queen.`, row, col, false);
                queens[row] = -1;
            } else {
                 addStep(`Position (${row}, ${col}) is not safe.`, row, col, false);
            }
        }
        
        // If no column is safe in this row
        return false;
    }

    addStep('Starting N-Queens problem.', 0, -1, true);
    solve(0);

    const lastState = steps[steps.length-1].state as NQueensStepState;
    if (!lastState.isSolution) {
        addStep('No solution found.', size - 1, -1, false);
    }

    return steps;
};
