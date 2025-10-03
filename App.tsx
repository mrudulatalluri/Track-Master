import React, { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { KnapsackVisualizer } from './components/KnapsackVisualizer';
import { NQueensVisualizer } from './components/NQueensVisualizer';
import { MazeVisualizer } from './components/MazeVisualizer';
import { Icon } from './components/Icon';
import { Algorithm, type Item, type Step } from './types';
import { generateKnapsackSteps } from './services/knapsackAlgorithm';
import { generateNQueensSteps } from './services/nqueensAlgorithm';
import { generateMazeSteps } from './services/mazeAlgorithm';
import { DEFAULT_ITEMS, DEFAULT_MAZE, ALGORITHMS } from './constants';

const App: React.FC = () => {
    // Algorithm and settings state
    const [selectedAlgorithm, setSelectedAlgorithm] = useState<Algorithm>(ALGORITHMS[0]);
    const [knapsackItems, setKnapsackItems] = useState<Item[]>(DEFAULT_ITEMS);
    const [knapsackCapacity, setKnapsackCapacity] = useState<number>(10);
    const [nQueensSize, setNQueensSize] = useState<number>(4);
    const [maze, setMaze] = useState<number[][]>(DEFAULT_MAZE);

    // Visualization state
    const [steps, setSteps] = useState<Step[]>([]);
    const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const [speed, setSpeed] = useState<number>(500); // ms per step
    const intervalRef = useRef<number | null>(null);
    
    const isFinished = currentStepIndex === steps.length - 1;

    // Handlers for settings changes
    const handleAlgorithmChange = (algo: Algorithm) => {
        if (isRunning) return;
        setSelectedAlgorithm(algo);
        handleReset();
    };

    // Visualization control handlers
    const handleStart = () => {
        let generatedSteps: Step[] = [];
        switch (selectedAlgorithm) {
            case Algorithm.Knapsack:
                generatedSteps = generateKnapsackSteps(knapsackItems, knapsackCapacity);
                break;
            case Algorithm.NQueens:
                generatedSteps = generateNQueensSteps(nQueensSize);
                break;
            case Algorithm.Maze:
                generatedSteps = generateMazeSteps(maze);
                break;
        }
        setSteps(generatedSteps);
        setCurrentStepIndex(0);
        setIsRunning(true);
    };

    const handleReset = () => {
        setIsRunning(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
        setSteps([]);
        setCurrentStepIndex(0);
    };

    const handlePlayPause = () => {
        setIsRunning(prev => !prev);
    };

    const handleNext = useCallback(() => {
        setCurrentStepIndex(prev => Math.min(prev + 1, steps.length - 1));
    }, [steps.length]);

    const handlePrev = () => {
        setCurrentStepIndex(prev => Math.max(prev - 1, 0));
    };

    // Auto-play effect
    useEffect(() => {
        if (isRunning && !isFinished) {
            intervalRef.current = window.setInterval(() => {
                handleNext();
            }, speed);
        } else {
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (isFinished) setIsRunning(false); // Stop running when finished
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isRunning, isFinished, speed, handleNext]);
    
    const renderVisualizer = () => {
        if (steps.length === 0) {
            return <WelcomeScreen />;
        }
        const currentStep = steps[currentStepIndex];
        const statusMessage = currentStep.message;

        switch (selectedAlgorithm) {
            case Algorithm.Knapsack:
                return <KnapsackVisualizer step={currentStep} allItems={knapsackItems} capacity={knapsackCapacity} statusMessage={statusMessage} isFinished={isFinished} />;
            case Algorithm.NQueens:
                return <NQueensVisualizer step={currentStep} size={nQueensSize} statusMessage={statusMessage} />;
            case Algorithm.Maze:
                return <MazeVisualizer step={currentStep} maze={maze} statusMessage={statusMessage} />;
            default:
                return <WelcomeScreen />;
        }
    };
    
    const currentMetrics = steps.length > 0 ? steps[currentStepIndex].metrics : { steps: 0, backtracks: 0 };

    return (
        <div className="bg-brand-surface font-sans h-screen w-full flex text-brand-text-primary overflow-hidden">
            <Sidebar
                selectedAlgorithm={selectedAlgorithm}
                onAlgorithmChange={handleAlgorithmChange}
                knapsackItems={knapsackItems}
                onKnapsackItemsChange={setKnapsackItems}
                knapsackCapacity={knapsackCapacity}
                onKnapsackCapacityChange={setKnapsackCapacity}
                nQueensSize={nQueensSize}
                onNQueensSizeChange={setNQueensSize}
                onStart={handleStart}
                onReset={handleReset}
                isRunning={isRunning}
                stepsGenerated={steps.length > 0}
            />

            <main className="flex-1 flex flex-col p-8 overflow-hidden">
                <div className="flex-grow flex items-center justify-center">
                    {renderVisualizer()}
                </div>

                {steps.length > 0 && (
                    <div className="mt-8 flex-shrink-0">
                        {/* Metrics */}
                         <div className="bg-brand-sidebar p-4 rounded-lg">
                            <h3 className="text-md font-semibold mb-2 flex items-center text-brand-text-heading"><Icon name="metrics" className="w-5 h-5 mr-2" /> Metrics</h3>
                            <div className="flex justify-around text-center">
                                <div><span className="font-bold text-2xl">{currentStepIndex + 1}</span> / {steps.length}<div className="text-xs">Steps</div></div>
                                <div><span className="font-bold text-2xl">{currentMetrics.backtracks}</span><div className="text-xs">Backtracks</div></div>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="bg-brand-sidebar p-4 rounded-lg mt-4 flex flex-col space-y-3">
                            {/* Playback Controls */}
                            <div className="flex items-center justify-center space-x-4">
                                <button onClick={handlePrev} disabled={currentStepIndex === 0 || isRunning} className="p-2 disabled:text-gray-600"><Icon name="prev" /></button>
                                <button onClick={handlePlayPause} className="p-2 text-brand-primary w-12 h-12">
                                    {isRunning && !isFinished ? <Icon name="pause" className="w-8 h-8"/> : <Icon name="play" className="w-8 h-8"/>}
                                </button>
                                <button onClick={handleNext} disabled={isFinished || isRunning} className="p-2 disabled:text-gray-600"><Icon name="next" /></button>
                            </div>

                            {/* Speed Controller */}
                            <div className="flex items-center space-x-3 pt-2">
                                <span className="text-xs text-brand-text-secondary">Slow</span>
                                <input
                                    type="range"
                                    aria-label="Speed control"
                                    min="-2000" // Slower = higher ms value, inverted for slider direction
                                    max="-50"   // Faster = lower ms value, inverted for slider direction
                                    step="50"
                                    value={-speed}
                                    onChange={(e) => setSpeed(-Number(e.target.value))}
                                    className="w-full h-2 bg-brand-secondary rounded-lg appearance-none cursor-pointer"
                                />
                                <span className="text-xs text-brand-text-secondary">Fast</span>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;