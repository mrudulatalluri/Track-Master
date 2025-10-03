import { GoogleGenAI } from "@google/genai";
import { type Step, Algorithm, type NQueensStepState, type KnapsackStepState, type MazeStepState } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI explanations will not be available.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

function getNQueensPrompt(steps: Step[], currentStepIndex: number): string {
    const currentStep = steps[currentStepIndex];
    const state = currentStep.state as NQueensStepState;
    const prevMessage = currentStepIndex > 0 ? steps[currentStepIndex - 1].message : 'This is the first step.';

    return `
      You are a computer science professor explaining the N-Queens backtracking algorithm to a beginner.
      Analyze the following state of the algorithm and provide a short, simple explanation (1-2 sentences) of what's happening.
      
      Problem: N-Queens with a board size of ${state.queens.length}x${state.queens.length}.
      Previous Step's Action: "${prevMessage}"
      Current Step's Action: "${currentStep.message}"
      Current State Details:
      - Queens are placed at (row, col) positions: ${JSON.stringify(state.queens.map((c, r) => c !== -1 ? `(${r},${c})` : null).filter(Boolean))}.
      - The algorithm is currently at row ${state.currentRow}, trying to place a queen in column ${state.checkingCol}.
      
      Your task: Explain the decision being made in the "Current Step's Action". Be concise and clear. For example, explain why a position is safe, not safe, or why the algorithm is backtracking.
    `;
}

function getKnapsackPrompt(steps: Step[], currentStepIndex: number): string {
    const currentStep = steps[currentStepIndex];
    const state = currentStep.state as KnapsackStepState;
    const prevMessage = currentStepIndex > 0 ? steps[currentStepIndex - 1].message : 'This is the first step.';

    return `
      You are a computer science professor explaining the 0/1 Knapsack backtracking algorithm to a beginner.
      Analyze the following state of the algorithm and provide a short, simple explanation (1-2 sentences) of what's happening.
      
      Problem: 0/1 Knapsack.
      Previous Step's Action: "${prevMessage}"
      Current Step's Action: "${currentStep.message}"
      Current State Details:
      - Knapsack Capacity: Not provided, but not needed for explanation.
      - Current Weight: ${state.currentWeight}
      - Current Value: $${state.currentValue}
      - Considering item index: ${state.currentIndex}.
      - Items currently in knapsack (by index): ${JSON.stringify(state.includedIndices)}.
      - Best value found so far: $${state.bestValue}.
      
      Your task: Explain the decision being made in the "Current Step's Action". Focus on why an item is being included, excluded, or why a path is being pruned. Be concise and clear.
    `;
}

function getMazePrompt(steps: Step[], currentStepIndex: number): string {
    const currentStep = steps[currentStepIndex];
    const state = currentStep.state as MazeStepState;
    const prevMessage = currentStepIndex > 0 ? steps[currentStepIndex - 1].message : 'This is the first step.';

    return `
      You are a computer science professor explaining a Maze Solving backtracking algorithm to a beginner.
      Analyze the following state of the algorithm and provide a short, simple explanation (1-2 sentences) of what's happening.
      
      Problem: Maze Solver using Depth-First Search (DFS).
      Previous Step's Action: "${prevMessage}"
      Current Step's Action: "${currentStep.message}"
      Current State Details:
      - Current position (row, col): (${state.currentRow}, ${state.currentCol}).
      - Current path taken: ${JSON.stringify(state.path)}.
      
      Your task: Explain the decision being made in the "Current Step's Action". For example, explain why the algorithm is moving in a certain direction, hitting a wall, or backtracking from a dead end. Be concise and clear.
    `;
}

export const getExplanationForStep = async (algorithm: Algorithm, steps: Step[], currentStepIndex: number): Promise<string> => {
    if (!API_KEY) {
        throw new Error("API_KEY is not configured.");
    }

    let prompt = '';
    switch (algorithm) {
        case Algorithm.NQueens:
            prompt = getNQueensPrompt(steps, currentStepIndex);
            break;
        case Algorithm.Knapsack:
            prompt = getKnapsackPrompt(steps, currentStepIndex);
            break;
        case Algorithm.Maze:
            prompt = getMazePrompt(steps, currentStepIndex);
            break;
        default:
            return "Explanation not available for this algorithm.";
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.3,
                topP: 0.9,
            }
        });
        
        return response.text;
    } catch (error) {
        console.error("Gemini API error:", error);
        // Re-throw the original error from the API to provide a more specific message to the user.
        if (error instanceof Error) {
            throw error;
        }
        // Fallback for cases where the caught object is not an Error instance.
        throw new Error(`An unexpected error occurred: ${String(error)}`);
    }
};