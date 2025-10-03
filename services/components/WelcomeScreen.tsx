
import React from 'react';
import { Icon } from './Icon';

export const WelcomeScreen: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-brand-text-secondary">
            <Icon name="key" className="w-24 h-24 mb-6 text-brand-secondary" />
            <h2 className="text-3xl font-bold text-brand-text-heading mb-2">Welcome to TrackMaster</h2>
            <p className="max-w-md">
                Configure an algorithm on the left and click 'Start Visualization' to see the backtracking process in action.
            </p>
        </div>
    );
};
