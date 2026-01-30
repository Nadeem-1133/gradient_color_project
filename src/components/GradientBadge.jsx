import React from 'react';

const GradientBadge = ({ children, gradient = "from-cyan-400 to-blue-600" }) => {
    return (
        <span className="relative inline-flex items-center px-4 py-1.5 overflow-hidden text-xs font-bold text-white rounded-full group">
            <span className={`absolute inset-0 w-full h-full bg-gradient-to-br ${gradient} opacity-20 group-hover:opacity-30 transition-opacity`}></span>
            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r ${gradient}`}></span>
            <span className="relative flex items-center gap-1.5 uppercase tracking-wider">
                <span className="w-1 h-1 rounded-full bg-white animate-pulse"></span>
                {children}
            </span>
        </span>
    );
};

export default GradientBadge;
