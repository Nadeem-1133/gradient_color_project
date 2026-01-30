import React, { useState, useEffect } from 'react';
import GradientText from './GradientText';
import GradientButton from './GradientButton';

const GradientGenerator = () => {
    const [gradient, setGradient] = useState({
        color1: '#06b6d4',
        color2: '#3b82f6',
        color3: '#8b5cf6',
        type: 'linear',
        angle: 45
    });

    const [rgbaColors, setRgbaColors] = useState([]);

    // Function to generate random RGB/RGBA values
    const generateRandomRgba = () => {
        const colors = Array.from({ length: 3 }, () => {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            const a = Math.random().toFixed(2);
            return `rgba(${r}, ${g}, ${b}, ${a})`;
        });
        setRgbaColors(colors);
    };

    // Convert Hex to RGBA for internal styling
    const hexToRgba = (hex, alpha = 1) => {
        let r = 0, g = 0, b = 0;
        if (hex.length === 4) {
            r = parseInt(hex[1] + hex[1], 16);
            g = parseInt(hex[2] + hex[2], 16);
            b = parseInt(hex[3] + hex[3], 16);
        } else if (hex.length === 7) {
            r = parseInt(hex.substring(1, 3), 16);
            g = parseInt(hex.substring(3, 5), 16);
            b = parseInt(hex.substring(5, 7), 16);
        }
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    const getGradientStyle = () => {
        const c1 = gradient.color1;
        const c2 = gradient.color2;
        const c3 = gradient.color3;

        if (gradient.type === 'linear') {
            return { background: `linear-gradient(${gradient.angle}deg, ${c1}, ${c2}, ${c3})` };
        } else {
            return { background: `radial-gradient(circle, ${c1}, ${c2}, ${c3})` };
        }
    };

    useEffect(() => {
        generateRandomRgba();
    }, []);

    return (
        <section className="py-24 bg-gray-950 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Controls Side */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-4xl font-black text-white mb-2">
                                Custom <GradientText text="Generator" from="from-amber-400" to="to-red-500" />
                            </h2>
                            <p className="text-gray-400">Specify hex codes to create linear or radial gradients instantly.</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            {['color1', 'color2', 'color3'].map((key) => (
                                <div key={key} className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{key}</label>
                                    <input
                                        type="color"
                                        value={gradient[key]}
                                        onChange={(e) => setGradient({ ...gradient, [key]: e.target.value })}
                                        className="w-full h-12 rounded-lg bg-gray-900 border border-gray-800 cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={gradient[key]}
                                        onChange={(e) => setGradient({ ...gradient, [key]: e.target.value })}
                                        className="w-full bg-gray-900 border border-gray-800 rounded px-2 py-1 text-xs text-gray-300 font-mono"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setGradient({ ...gradient, type: 'linear' })}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${gradient.type === 'linear' ? 'bg-white text-black' : 'text-white border border-white/10 hover:bg-white/5'}`}
                            >
                                Linear
                            </button>
                            <button
                                onClick={() => setGradient({ ...gradient, type: 'radial' })}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${gradient.type === 'radial' ? 'bg-white text-black' : 'text-white border border-white/10 hover:bg-white/5'}`}
                            >
                                Radial
                            </button>
                            {gradient.type === 'linear' && (
                                <input
                                    type="range" min="0" max="360"
                                    value={gradient.angle}
                                    onChange={(e) => setGradient({ ...gradient, angle: e.target.value })}
                                    className="accent-white"
                                />
                            )}
                        </div>

                        <div className="p-6 rounded-2xl bg-gray-900/50 border border-white/5 space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-semibold text-gray-400">Random RGBA (3x)</span>
                                <button onClick={generateRandomRgba} className="text-xs text-cyan-400 hover:underline">Regenerate</button>
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                                {rgbaColors.map((rgba, i) => (
                                    <code key={i} className="block text-xs text-pink-400 bg-black/40 p-2 rounded border border-white/5">
                                        const color{i + 1} = "{rgba}";
                                    </code>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Preview Side */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
                        <div
                            style={getGradientStyle()}
                            className="relative aspect-video rounded-2xl shadow-2xl flex items-center justify-center border border-white/10 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                            <div className="relative text-center p-8 bg-black/40 backdrop-blur-3xl rounded-3xl border border-white/10 shadow-2xl">
                                <p className="text-white font-mono text-xs break-all leading-relaxed">
                                    {getGradientStyle().background}
                                </p>
                                <GradientButton onClick={() => navigator.clipboard.writeText(getGradientStyle().background)} className="mt-6">
                                    Copy CSS Code
                                </GradientButton>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default GradientGenerator;
