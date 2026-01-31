import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProgressBarApp() {
    const [bars, setBars] = useState([
        { id: 1, value: 50 },
        { id: 2, value: 25 },
        { id: 3, value: 80 },
    ]);

    const addBar = () => {
        setBars([...bars, { id: Date.now(), value: 0 }]);
    };

    const removeBar = (id) => {
        setBars(bars.filter(b => b.id !== id));
    };

    const updateValue = (id, newValue) => {
        let val = parseInt(newValue);
        if (isNaN(val)) val = 0;

        // Clamp value
        if (val < 0) val = 0;
        if (val > 100) val = 100;

        setBars(bars.map(b => b.id === id ? { ...b, value: val } : b));
    };

    // Calculate total progress (Average)
    const totalProgress = bars.length > 0
        ? Math.round(bars.reduce((acc, curr) => acc + curr.value, 0) / bars.length)
        : 0;

    const getColor = (percent) => {
        if (percent < 40) return 'bg-red-500';
        if (percent > 70) return 'bg-green-500';
        return 'bg-blue-500';
    };

    const getTextColor = (percent) => {
        if (percent < 40) return 'text-red-400';
        if (percent > 70) return 'text-green-400';
        return 'text-blue-400';
    };

    return (
        <div className="max-w-2xl mx-auto space-y-12">

            {/* Main Global Progress */}
            <div className="text-center p-8 bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden">
                <h3 className="text-2xl font-bold mb-6 text-slate-100">Overall Progress</h3>

                <div className="relative h-8 bg-slate-700/50 rounded-full overflow-hidden mb-2">
                    <motion.div
                        className={`absolute top-0 left-0 h-full ${getColor(totalProgress)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${totalProgress}%` }}
                        transition={{ type: "spring", stiffness: 50, damping: 15 }}
                    />
                    {/* Striped overlay for effect */}
                    <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzhhZWGMYAEYB8RmROaABADeOQ8CXl/xfgAAAABJRU5ErkJggg==')] opacity-20"></div>
                </div>
                <p className={`text-5xl font-black mt-4 ${getTextColor(totalProgress)}`}>
                    {totalProgress}%
                </p>
            </div>

            {/* Inputs and Sub-bars */}
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-semibold text-slate-300">Individual Inputs</h4>
                    <button
                        onClick={addBar}
                        className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-lg text-sm transition-colors"
                    >
                        <Plus size={16} /> Add Input
                    </button>
                </div>

                <div className="space-y-6">
                    {bars.map((bar, index) => (
                        <motion.div
                            key={bar.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="grid grid-cols-[80px_1fr_40px] items-center gap-4"
                        >
                            {/* Input */}
                            <input
                                type="number"
                                value={bar.value}
                                onChange={(e) => updateValue(bar.id, e.target.value)}
                                className="bg-slate-900 border border-slate-700 rounded-lg py-2 px-3 text-center text-slate-200 focus:border-blue-500 outline-none font-mono"
                            />

                            {/* Bar */}
                            <div className="h-4 bg-slate-700/50 rounded-full overflow-hidden relative">
                                <motion.div
                                    className={`absolute top-0 left-0 h-full ${getColor(bar.value)}`}
                                    initial={false}
                                    animate={{ width: `${bar.value}%` }}
                                    transition={{ ease: "easeOut", duration: 0.5 }}
                                />
                            </div>

                            {/* Delete */}
                            <button
                                onClick={() => removeBar(bar.id)}
                                className="text-slate-500 hover:text-red-400 transition-colors p-2"
                                disabled={bars.length === 1}
                            >
                                <Trash2 size={18} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
