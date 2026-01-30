import React from 'react';

const GradientCard = ({ title, description, gradient, icon }) => {
    return (
        <div className={`relative p-8 rounded-3xl bg-gray-900 border border-gray-800 hover:border-transparent transition-all duration-500 group overflow-hidden`}>
            {/* Decorative gradient background on hover */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${gradient}`} />

            {/* Border gradient logic */}
            <div className={`absolute -inset-[1px] bg-gradient-to-br ${gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

            <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 text-white text-2xl shadow-lg shadow-current/20`}>
                    {icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400">
                    {title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default GradientCard;
