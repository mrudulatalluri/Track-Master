import { type Item, type Step, type KnapsackStepState, type Metrics } from '../types';

export const generateKnapsackSteps = (items: Item[], capacity: number): Step[] => {
    const steps: Step[] = [];
    let metrics: Metrics = { steps: 0, backtracks: 0 };
    let bestValue = 0;
    let bestIncludedIndices: number[] = []; // Track best items

    const addStep = (
        message: string,
        currentIndex: number,
        currentWeight: number,
        currentValue: number,
        includedIndices: number[],
        consideredItems: number
    ) => {
        metrics = { ...metrics, steps: metrics.steps + 1 };
        const state: KnapsackStepState = {
            currentIndex,
            currentWeight,
            currentValue,
            includedIndices: [...includedIndices],
            bestValue,
            consideredItems,
        };
        steps.push({ message, state, metrics: { ...metrics } });
    };

    function knapsackRecursive(
        currentIndex: number,
        currentWeight: number,
        currentValue: number,
        includedIndices: number[]
    ) {
        if (currentIndex >= items.length) {
            if (currentValue > bestValue) {
                bestValue = currentValue;
                bestIncludedIndices = [...includedIndices];
            }
            return;
        }

        addStep(
            `Evaluating item ${currentIndex + 1} ('${items[currentIndex]?.name}').`,
            currentIndex,
            currentWeight,
            currentValue,
            includedIndices,
            currentIndex
        );
        
        const currentItem = items[currentIndex];

        // Case 1: Explore WITH the current item (if it fits)
        if (currentWeight + currentItem.weight <= capacity) {
            includedIndices.push(currentIndex);
            addStep(
                `Including '${currentItem.name}'. Fits in knapsack.`,
                currentIndex,
                currentWeight + currentItem.weight,
                currentValue + currentItem.value,
                includedIndices,
                currentIndex + 1
            );
            knapsackRecursive(
                currentIndex + 1,
                currentWeight + currentItem.weight,
                currentValue + currentItem.value,
                includedIndices
            );
            includedIndices.pop(); // Backtrack
            metrics = { ...metrics, backtracks: metrics.backtracks + 1 };
            addStep(
                `Backtracking after exploring with '${currentItem.name}'.`,
                currentIndex,
                currentWeight,
                currentValue,
                includedIndices,
                currentIndex + 1
            );

        } else {
            addStep(
                `Skipping '${currentItem.name}'. Does not fit.`,
                currentIndex,
                currentWeight,
                currentValue,
                includedIndices,
                currentIndex + 1
            );
        }

        // Case 2: Explore WITHOUT the current item
        knapsackRecursive(currentIndex + 1, currentWeight, currentValue, includedIndices);
    }
    
    knapsackRecursive(0, 0, 0, []);

    // Add a final, conclusive step showing the optimal solution
    const finalWeight = bestIncludedIndices.reduce((sum, i) => sum + items[i].weight, 0);
    const finalValue = bestIncludedIndices.reduce((sum, i) => sum + items[i].value, 0);
    
    steps.push({
        message: `Finished. Best value found is $${bestValue}.`,
        state: { 
            currentIndex: items.length,
            currentWeight: finalWeight,
            currentValue: finalValue,
            includedIndices: bestIncludedIndices,
            bestValue: bestValue,
            consideredItems: items.length 
        },
        metrics,
    });

    return steps;
};
