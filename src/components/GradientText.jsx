import React from 'react';

const GradientText = ({ text, from = 'from-cyan-400', via = 'via-blue-500', to = 'to-purple-600', className = '' }) => {
    return (
        <span className={`bg-gradient-to-r ${from} ${via} ${to} bg-clip-text text-transparent font-bold ${className}`}>
            {text}
        </span>
    );
};

export default GradientText;
