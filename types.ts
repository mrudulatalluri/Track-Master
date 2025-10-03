export enum Algorithm {
    Knapsack = '0/1 Knapsack',
    NQueens = 'N-Queens',
    Maze = 'Maze Solver',
}

export interface Item {
    id: string;
    name: string;
    weight: number;
    value: number;
}

export interface Metrics {
    steps: number;
    backtracks: number;
}

export interface KnapsackStepState {
    currentIndex: number;
    currentWeight: number;
    currentValue: number;
    includedIndices: number[];
    bestValue: number;
    consideredItems: number;
}

export interface NQueensStepState {
    queens: number[];
    currentRow: number;
    isSafe: boolean;
    isSolution: boolean;
    checkingCol: number;
}

export interface MazeStepState {
    maze: number[][];
    path: { row: number; col: number }[];
    currentRow: number;
    currentCol: number;
    foundPath: boolean;
}

export type AnyStepState = KnapsackStepState | NQueensStepState | MazeStepState;

export interface Step {
    message: string;
    state: AnyStepState;
    metrics: Metrics;
}

// FIX: Exported the missing ToastState interface to resolve errors in Toast.tsx.
export interface ToastState {
    type: 'success' | 'error' | 'loading';
    message: string;
}
