import React from 'react';
import GradientCard from './GradientCard';

const GradientsSection = () => {
    const gradients = [
        {
            title: "Neon Ocean",
            description: "A vibrant blend of cyan and deep ocean blue for tech interfaces.",
            gradient: "from-cyan-400 via-blue-500 to-indigo-600",
            icon: "🌊"
        },
        {
            title: "Sunset Glow",
            description: "Warm oranges and purples that evoke a sense of calm and luxury.",
            gradient: "from-orange-400 via-pink-500 to-purple-600",
            icon: "☀️"
        },
        {
            title: "Emerald Forest",
            description: "Deep greens and light emeralds for organic and fresh designs.",
            gradient: "from-green-400 via-emerald-500 to-teal-600",
            icon: "🌲"
        },
        {
            title: "Cosmic Nebula",
            description: "Deep space purples and pinks for creative and futuristic apps.",
            gradient: "from-fuchsia-500 via-purple-600 to-blue-700",
            icon: "✨"
        },
        {
            title: "Lava Flow",
            description: "Intense reds and oranges for bold actions and high energy.",
            gradient: "from-red-500 via-orange-600 to-yellow-500",
            icon: "🔥"
        },
        {
            title: "Hyper Space",
            description: "Sleek blue to violet transitions for modern dashboard elements.",
            gradient: "from-slate-900 via-purple-900 to-slate-900",
            icon: "🚀"
        }
    ];

    return (
        <section className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl font-bold text-white mb-4">The Collection</h2>
                    <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {gradients.map((grad, index) => (
                        <GradientCard
                            key={index}
                            title={grad.title}
                            description={grad.description}
                            gradient={grad.gradient}
                            icon={grad.icon}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GradientsSection;
