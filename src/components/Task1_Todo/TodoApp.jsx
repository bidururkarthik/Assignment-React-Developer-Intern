import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, AlertCircle, PlayCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TodoApp() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('todo_tasks');
        return saved ? JSON.parse(saved) : [];
    });
    const [newTask, setNewTask] = useState('');
    const [priority, setPriority] = useState('medium');
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        localStorage.setItem('todo_tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        const task = {
            id: Date.now(),
            text: newTask,
            completed: false,
            priority,
            createdAt: new Date().toISOString()
        };

        setTasks([task, ...tasks]);
        setNewTask('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'active') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    const getPriorityColor = (p) => {
        switch (p) {
            case 'high': return 'text-red-400 bg-red-400/10 border-red-400/20';
            case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
            case 'low': return 'text-green-400 bg-green-400/10 border-green-400/20';
            default: return 'text-slate-400';
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            {/* Input Section */}
            <form onSubmit={addTask} className="mb-8 p-4 bg-slate-700/30 rounded-2xl border border-slate-600/50 flex gap-4 items-center">
                <div className="flex-1">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="Add a new task..."
                        className="w-full bg-transparent border-none outline-none text-lg placeholder-slate-500 text-white"
                    />
                </div>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none focus:border-blue-500"
                >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                </select>

                <button
                    type="submit"
                    disabled={!newTask.trim()}
                    className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors"
                >
                    <Plus size={24} />
                </button>
            </form>

            {/* Filters */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-2 p-1 bg-slate-800/50 rounded-xl">
                    {['all', 'active', 'completed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f
                                    ? 'bg-slate-700 text-white shadow-sm'
                                    : 'text-slate-400 hover:text-slate-200'
                                }`}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)} ({
                                tasks.filter(t => f === 'all' ? true : f === 'active' ? !t.completed : t.completed).length
                            })
                        </button>
                    ))}
                </div>
            </div>

            {/* Task List */}
            <div className="space-y-3">
                <AnimatePresence initial={false} mode='popLayout'>
                    {filteredTasks.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12 text-slate-500"
                        >
                            <div className="mb-3 flex justify-center">
                                <CheckCircle2 size={48} className="opacity-20" />
                            </div>
                            <p>No tasks found</p>
                        </motion.div>
                    ) : (
                        filteredTasks.map((task) => (
                            <motion.div
                                key={task.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className={`group flex items-center gap-4 p-4 rounded-xl border transition-all ${task.completed
                                        ? 'bg-slate-800/30 border-slate-800 opacity-60'
                                        : 'bg-slate-800/80 border-slate-700 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5'
                                    }`}
                            >
                                <button
                                    onClick={() => toggleTask(task.id)}
                                    className={`transition-colors ${task.completed ? 'text-green-500' : 'text-slate-500 group-hover:text-blue-400'
                                        }`}
                                >
                                    {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                                </button>

                                <div className="flex-1 min-w-0">
                                    <p className={`text-lg font-medium truncate transition-all ${task.completed ? 'line-through text-slate-500' : 'text-white'
                                        }`}>
                                        {task.text}
                                    </p>
                                </div>

                                <div className={`px-2 py-1 rounded text-xs font-semibold border ${getPriorityColor(task.priority)}`}>
                                    {task.priority.toUpperCase()}
                                </div>

                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
