
import { type Item, Algorithm } from './types';

export const ALGORITHMS = [
    Algorithm.Knapsack,
    Algorithm.NQueens,
    Algorithm.Maze,
];

export const DEFAULT_ITEMS: Item[] = [
    { id: '1', name: 'Jewel', weight: 2, value: 15 },
    { id: '2', name: 'Tome', weight: 3, value: 20 },
    { id: '3', name: 'Crown', weight: 5, value: 30 },
    { id: '4', name: 'Statue', weight: 4, value: 25 },
    { id: '5', name: 'Goblet', weight: 1, value: 10 },
];

// 0: path, 1: wall, 2: start, 3: end
export const DEFAULT_MAZE: number[][] = [
    [2, 0, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [1, 0, 1, 1, 1, 1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 0, 0, 1, 3],
];
