import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer as TimerIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TimerApp() {
    const [initialSeconds, setInitialSeconds] = useState(10);
    const [timeLeft, setTimeLeft] = useState(10000); // in ms
    const [status, setStatus] = useState('idle'); // idle, running, paused, completed

    const timerIntervalRef = useRef(null);
    const endTimeRef = useRef(null);

    // Load state from localStorage on mount
    useEffect(() => {
        const savedState = JSON.parse(localStorage.getItem('timer_state'));
        if (savedState) {
            setInitialSeconds(savedState.initialSeconds);
            setStatus(savedState.status);

            if (savedState.status === 'running') {
                const now = Date.now();
                const remaining = savedState.endTime - now;
                if (remaining > 0) {
                    endTimeRef.current = savedState.endTime;
                    setTimeLeft(remaining);
                    startTick();
                } else {
                    setTimeLeft(0);
                    setStatus('completed');
                }
            } else {
                setTimeLeft(savedState.timeLeft);
            }
        }
    }, []);

    // Persist state
    useEffect(() => {
        const stateToSave = {
            initialSeconds,
            timeLeft,
            status,
            endTime: endTimeRef.current
        };
        localStorage.setItem('timer_state', JSON.stringify(stateToSave));
    }, [timeLeft, status, initialSeconds]);

    const startTick = () => {
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

        timerIntervalRef.current = setInterval(() => {
            const now = Date.now();
            const diff = endTimeRef.current - now;

            if (diff <= 0) {
                setTimeLeft(0);
                setStatus('completed');
                clearInterval(timerIntervalRef.current);
            } else {
                setTimeLeft(diff);
            }
        }, 16); // ~60fps
    };

    const handleStart = () => {
        const ms = initialSeconds * 1000;
        setTimeLeft(ms);
        endTimeRef.current = Date.now() + ms;
        setStatus('running');
        startTick();
    };

    const handleResume = () => {
        endTimeRef.current = Date.now() + timeLeft;
        setStatus('running');
        startTick();
    };

    const handlePause = () => {
        clearInterval(timerIntervalRef.current);
        setStatus('paused');
    };

    const handleReset = () => {
        clearInterval(timerIntervalRef.current);
        setStatus('idle');
        setTimeLeft(initialSeconds * 1000);
        localStorage.removeItem('timer_state'); // Clear persistence on reset
    };

    const formatTime = (ms) => {
        const seconds = Math.floor(ms / 1000);
        const milliseconds = Math.floor((ms % 1000) / 10); // Show 2 digits
        return `${seconds}.${milliseconds.toString().padStart(2, '0')}s`;
    };

    return (
        <div className="max-w-md mx-auto text-center space-y-8">

            {/* Configuration */}
            <div className={`transition-all duration-300 ${status !== 'idle' ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
                <label className="block text-slate-400 text-sm mb-2 font-medium">Set Duration (seconds)</label>
                <div className="relative inline-block w-full max-w-[200px]">
                    <input
                        type="number"
                        value={initialSeconds}
                        onChange={(e) => {
                            const val = Math.max(1, parseInt(e.target.value) || 0);
                            setInitialSeconds(val);
                            setTimeLeft(val * 1000);
                        }}
                        disabled={status !== 'idle'}
                        className="w-full bg-slate-800 border border-slate-600 rounded-xl py-3 px-4 text-center text-xl font-bold text-white outline-none focus:border-blue-500 disabled:bg-slate-900"
                    />
                </div>
            </div>

            {/* Timer Display */}
            <div className="relative py-12">
                <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full"></div>
                <motion.div
                    className="relative"
                    animate={{ scale: status === 'running' ? [1, 1.02, 1] : 1 }}
                    transition={{ repeat: status === 'running' ? Infinity : 0, duration: 1 }}
                >
                    <h2 className={`text-7xl font-mono font-black tracking-tighter tabular-nums ${status === 'completed' ? 'text-red-500' :
                            status === 'running' ? 'text-white' : 'text-slate-400'
                        }`}>
                        {status === 'completed' ? "0.00s" : formatTime(timeLeft)}
                    </h2>
                </motion.div>

                {status === 'completed' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 text-red-400 font-bold text-xl flex items-center justify-center gap-2"
                    >
                        <TimerIcon /> Time's Up!
                    </motion.div>
                )}

                <div className="mt-4 inline-flex px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono uppercase tracking-widest text-slate-400">
                    Status: <span className={
                        status === 'running' ? 'text-green-400 mx-1' :
                            status === 'paused' ? 'text-yellow-400 mx-1' :
                                status === 'completed' ? 'text-red-400 mx-1' : 'text-slate-200 mx-1'
                    }>{status}</span>
                </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4">
                {status === 'idle' && (
                    <button
                        onClick={handleStart}
                        className="bg-green-600 hover:bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-green-600/20 transition-all hover:scale-105"
                        title="Start"
                    >
                        <Play fill="currentColor" size={24} />
                    </button>
                )}

                {status === 'running' && (
                    <button
                        onClick={handlePause}
                        className="bg-yellow-500 hover:bg-yellow-400 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/20 transition-all hover:scale-105"
                        title="Pause"
                    >
                        <Pause fill="currentColor" size={24} />
                    </button>
                )}

                {status === 'paused' && (
                    <button
                        onClick={handleResume}
                        className="bg-green-600 hover:bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-green-600/20 transition-all hover:scale-105"
                        title="Resume"
                    >
                        <Play fill="currentColor" size={24} />
                    </button>
                )}

                {(status !== 'idle') && (
                    <button
                        onClick={handleReset}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-200 w-16 h-16 rounded-full flex items-center justify-center shadow-lg border border-slate-600 transition-all hover:scale-105"
                        title="Reset"
                    >
                        <RotateCcw size={24} />
                    </button>
                )}
            </div>
        </div>
    );
}
