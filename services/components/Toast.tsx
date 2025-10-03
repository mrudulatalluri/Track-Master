
import React, { useEffect } from 'react';
import { type ToastState } from '../types';
import { Icon } from './Icon';

interface ToastProps extends ToastState {
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ type, message, onClose }) => {
  useEffect(() => {
    if (type !== 'loading') {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [type, onClose]);

  const config = {
    success: {
      bgColor: 'bg-brand-success',
      icon: <Icon name="check" className="w-6 h-6 text-white" />,
      title: 'AI Explanation'
    },
    error: {
      bgColor: 'bg-brand-error',
      icon: <Icon name="x" className="w-6 h-6 text-white" />,
      title: 'AI Explanation Error'
    },
    loading: {
      bgColor: 'bg-blue-500',
      icon: (
        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ),
      title: 'AI Thinking...'
    }
  };

  const { bgColor, icon, title } = config[type];

  return (
    <div className="fixed bottom-5 right-5 w-full max-w-sm z-50 animate-fade-in-up">
      <div className={`${bgColor} rounded-lg shadow-lg p-4`}>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            {icon}
          </div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className="text-sm font-bold text-white">{title}</p>
            <p className="mt-1 text-sm text-white">{message}</p>
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button onClick={onClose} className="rounded-md inline-flex text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              <span className="sr-only">Close</span>
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};