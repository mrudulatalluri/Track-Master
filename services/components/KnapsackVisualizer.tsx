
import React from 'react';
import { type Step, type Item, type KnapsackStepState } from '../types';
import { Icon } from './Icon';

interface KnapsackVisualizerProps {
    step: Step;
    allItems: Item[];
    capacity: number;
    statusMessage: string;
    isFinished: boolean;
}

const StatCard: React.FC<{ label: string; value: React.ReactNode; children?: React.ReactNode }> = ({ label, value, children }) => (
    <div className="bg-brand-sidebar p-4 rounded-lg shadow-md text-center">
        <div className="text-sm text-brand-text-secondary mb-2">{label}</div>
        <div className="text-3xl font-bold text-brand-text-heading">{value}</div>
        {children}
    </div>
);

const ITEM_ICONS: { [key: string]: React.ReactNode } = {
    'jewel': <Icon name="gem" className="w-8 h-8 mx-auto mb-2 text-brand-primary" />,
    'tome': <Icon name="book" className="w-8 h-8 mx-auto mb-2 text-brand-primary" />,
    'crown': <Icon name="crown" className="w-8 h-8 mx-auto mb-2 text-brand-primary" />,
    'statue': <Icon name="statue" className="w-8 h-8 mx-auto mb-2 text-brand-primary" />,
    'goblet': <Icon name="goblet" className="w-8 h-8 mx-auto mb-2 text-brand-primary" />,
};

const ItemCard: React.FC<{ item: Item; status: 'included' | 'excluded' | 'considering' | 'pending' }> = ({ item, status }) => {
    const baseClasses = "bg-brand-sidebar p-4 rounded-lg shadow-lg transition-all duration-300 transform";
    const statusClasses = {
        included: "border-2 border-brand-success scale-105",
        excluded: "border-2 border-brand-error opacity-60",
        considering: "border-2 border-brand-primary ring-2 ring-brand-primary",
        pending: "border-2 border-transparent"
    };

    const statusIcon = {
        included: <div className="absolute top-2 right-2 w-6 h-6 bg-brand-success rounded-full flex items-center justify-center"><Icon name="check" className="w-4 h-4 text-white" /></div>,
        excluded: <div className="absolute top-2 right-2 w-6 h-6 bg-brand-error rounded-full flex items-center justify-center"><Icon name="x" className="w-4 h-4 text-white" /></div>,
        considering: null,
        pending: null,
    };

    return (
        <div className={`${baseClasses} ${statusClasses[status]} relative`}>
            {statusIcon[status]}
            {ITEM_ICONS[item.name.toLowerCase()] || <Icon name="knapsack" className="w-8 h-8 mx-auto mb-2 text-brand-primary" />}
            <h3 className="text-lg font-bold text-center text-brand-text-heading">{item.name}</h3>
            <div className="mt-3 text-sm text-brand-text-secondary space-y-1">
                <div className="flex justify-center items-center"><Icon name="weight" className="w-4 h-4 mr-2" /> Weight: {item.weight}</div>
                <div className="flex justify-center items-center"><Icon name="value" className="w-4 h-4 mr-2" /> Value: ${item.value}</div>
            </div>
        </div>
    );
};

export const KnapsackVisualizer: React.FC<KnapsackVisualizerProps> = ({ step, allItems, capacity, statusMessage, isFinished }) => {
    const state = step.state as KnapsackStepState;

    const getItemStatus = (index: number): 'included' | 'excluded' | 'considering' | 'pending' => {
        if (state.includedIndices.includes(index)) {
            return 'included';
        }
        if (state.currentIndex === index && !isFinished) {
            return 'considering';
        }
        if (index < state.currentIndex) {
            return 'excluded';
        }
        return 'pending';
    };

    const finalMessage = `Algorithm finished. Best solution value: $${state.bestValue}`;

    return (
        <div className="flex flex-col h-full">
            <header className="text-center mb-8">
                <h1 className="text-3xl font-bold text-brand-text-heading">Knapsack State</h1>
                <p className="text-brand-text-secondary mt-1">{isFinished ? finalMessage : statusMessage}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard label="Current Weight" value={<>{state.currentWeight} / {capacity}</>}>
                    <div className="w-full bg-brand-secondary rounded-full h-2.5 mt-3">
                        <div className="bg-brand-primary h-2.5 rounded-full" style={{ width: `${(state.currentWeight / capacity) * 100}%` }}></div>
                    </div>
                </StatCard>
                <StatCard label="Current Value" value={`$${state.currentValue}`} />
                <StatCard label="Items Considered" value={<>{state.consideredItems} / {allItems.length}</>} />
            </div>

            <div className="flex-grow">
                <h2 className="text-2xl font-bold text-brand-text-heading mb-4 text-center">Items</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {allItems.map((item, index) => (
                        <ItemCard key={item.id} item={item} status={getItemStatus(index)} />
                    ))}
                </div>
            </div>
        </div>
    );
};
