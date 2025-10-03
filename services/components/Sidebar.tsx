import React from 'react';
import { Algorithm, type Item } from '../types';
import { ALGORITHMS } from '../constants';
import { Icon } from './Icon';

interface SidebarProps {
    selectedAlgorithm: Algorithm;
    onAlgorithmChange: (algo: Algorithm) => void;
    knapsackItems: Item[];
    onKnapsackItemsChange: (items: Item[]) => void;
    knapsackCapacity: number;
    onKnapsackCapacityChange: (capacity: number) => void;
    nQueensSize: number;
    onNQueensSizeChange: (size: number) => void;
    onStart: () => void;
    onReset: () => void;
    isRunning: boolean;
    stepsGenerated: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
    selectedAlgorithm,
    onAlgorithmChange,
    knapsackItems,
    onKnapsackItemsChange,
    knapsackCapacity,
    onKnapsackCapacityChange,
    nQueensSize,
    onNQueensSizeChange,
    onStart,
    onReset,
    isRunning,
    stepsGenerated,
}) => {

    const handleItemChange = (index: number, field: keyof Item, value: string | number) => {
        const newItems = [...knapsackItems];
        if (field === 'name' || field === 'id') {
            newItems[index] = { ...newItems[index], [field]: value };
        } else {
            newItems[index] = { ...newItems[index], [field]: Number(value) };
        }
        onKnapsackItemsChange(newItems);
    };

    const addItem = () => {
        const newItem: Item = { id: Date.now().toString(), name: 'New Item', weight: 1, value: 1 };
        onKnapsackItemsChange([...knapsackItems, newItem]);
    };

    const removeItem = (index: number) => {
        onKnapsackItemsChange(knapsackItems.filter((_, i) => i !== index));
    };

    const renderKnapsackSettings = () => (
        <div className="space-y-4">
            <div>
                <label htmlFor="capacity" className="block text-sm font-medium text-brand-text-secondary mb-1">Knapsack Capacity</label>
                <input
                    type="number"
                    id="capacity"
                    value={knapsackCapacity}
                    onChange={(e) => onKnapsackCapacityChange(Number(e.target.value))}
                    className="w-full bg-brand-surface p-2 rounded-md border border-brand-secondary focus:ring-brand-primary focus:border-brand-primary"
                    disabled={isRunning || stepsGenerated}
                />
            </div>
            <h4 className="text-md font-semibold text-brand-text-heading">Items</h4>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {knapsackItems.map((item, index) => (
                    <div key={item.id} className="bg-brand-surface p-3 rounded-lg border border-brand-secondary space-y-2">
                        <div className="flex justify-between items-center">
                            <input
                                type="text"
                                value={item.name}
                                onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                                className="bg-transparent font-semibold w-full"
                                disabled={isRunning || stepsGenerated}
                            />
                            <button onClick={() => removeItem(index)} disabled={isRunning || stepsGenerated} className="text-brand-text-secondary hover:text-brand-error"><Icon name="trash" className="w-4 h-4" /></button>
                        </div>
                        <div className="flex space-x-2">
                            <div className="relative w-1/2">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                                    <Icon name="weight" className="h-4 w-4 text-brand-text-secondary" />
                                </div>
                                <input 
                                    type="number" 
                                    value={item.weight} 
                                    onChange={(e) => handleItemChange(index, 'weight', e.target.value)} 
                                    aria-label="Weight"
                                    className="w-full bg-brand-secondary p-1 pl-7 rounded-md"
                                    disabled={isRunning || stepsGenerated} 
                                />
                            </div>
                            <div className="relative w-1/2">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                                    <Icon name="value" className="h-4 w-4 text-brand-text-secondary" />
                                </div>
                                <input 
                                    type="number" 
                                    value={item.value} 
                                    onChange={(e) => handleItemChange(index, 'value', e.target.value)} 
                                    aria-label="Value"
                                    className="w-full bg-brand-secondary p-1 pl-7 rounded-md"
                                    disabled={isRunning || stepsGenerated} 
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={addItem} disabled={isRunning || stepsGenerated} className="w-full flex items-center justify-center p-2 border-2 border-dashed border-brand-secondary rounded-lg hover:border-brand-primary text-brand-text-secondary hover:text-brand-primary">
                <Icon name="plus" className="w-5 h-5 mr-2" /> Add Item
            </button>
        </div>
    );

    const renderNQueensSettings = () => (
        <div className="space-y-4">
            <label htmlFor="n-size" className="block text-sm font-medium text-brand-text-secondary mb-1">Board Size (N)</label>
            <input
                type="number"
                id="n-size"
                min="4"
                max="12"
                value={nQueensSize}
                onChange={(e) => onNQueensSizeChange(Number(e.target.value))}
                className="w-full bg-brand-surface p-2 rounded-md border border-brand-secondary focus:ring-brand-primary focus:border-brand-primary"
                disabled={isRunning || stepsGenerated}
            />
        </div>
    );

    const renderMazeSettings = () => (
        <div className="text-center text-brand-text-secondary p-4 bg-brand-surface rounded-lg border border-brand-secondary">
            The maze layout is currently not editable.
        </div>
    );


    return (
        <aside className="bg-brand-sidebar text-brand-text-primary w-96 p-6 flex flex-col h-full border-r border-brand-secondary">
            <header className="flex items-center mb-8">
                <Icon name="logo" className="w-10 h-10 text-brand-primary" />
                <h1 className="text-2xl font-bold ml-3 text-brand-text-heading">TrackMaster</h1>
            </header>

            <div className="flex-grow overflow-y-auto pr-2">
                <section className="mb-6">
                    <h2 className="text-lg font-semibold text-brand-text-heading mb-3">Algorithm</h2>
                    <div className="space-y-2">
                        {ALGORITHMS.map(algo => (
                            <button
                                key={algo}
                                onClick={() => onAlgorithmChange(algo)}
                                disabled={isRunning}
                                className={`w-full text-left p-3 rounded-lg transition-colors flex items-center ${selectedAlgorithm === algo ? 'bg-brand-primary text-white' : 'hover:bg-brand-secondary'} disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                <Icon name={algo === Algorithm.Knapsack ? 'knapsack' : algo === Algorithm.NQueens ? 'queens' : 'maze'} className="w-5 h-5 mr-3" />
                                {algo}
                            </button>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-brand-text-heading mb-3 flex items-center">
                        <Icon name="settings" className="w-5 h-5 mr-3" />
                        Configuration
                    </h2>
                    <div className="bg-brand-sidebar p-4 rounded-lg">
                        {selectedAlgorithm === Algorithm.Knapsack && renderKnapsackSettings()}
                        {selectedAlgorithm === Algorithm.NQueens && renderNQueensSettings()}
                        {selectedAlgorithm === Algorithm.Maze && renderMazeSettings()}
                    </div>
                </section>
            </div>


            <div className="mt-auto pt-6">
                <button
                    onClick={stepsGenerated ? onReset : onStart}
                    disabled={isRunning}
                    className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                >
                    {stepsGenerated ? 'Reset Visualization' : 'Start Visualization'}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;