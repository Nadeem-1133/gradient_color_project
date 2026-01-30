import React from 'react';

const GradientButton = ({ children, onClick, from = 'from-indigo-500', to = 'to-purple-600', className = '' }) => {
    return (
        <button
            onClick={onClick}
            className={`relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-sm font-medium text-white rounded-lg group bg-gradient-to-br ${from} ${to} group-hover:from-indigo-500 group-hover:to-purple-600 hover:text-white focus:ring-4 focus:outline-none focus:ring-indigo-300 transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 ${className}`}
        >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
                {children}
            </span>
        </button>
    );
};

export default GradientButton;
