import { useState, useMemo } from 'react';
import { Search, Users } from 'lucide-react';

const NAMES = [
    "Alice Johnson", "Bob Smith", "Charlie Brown", "David Wilson", "Eva Martinez",
    "Frank Thomas", "Grace Lee", "Hannah White", "Ian Clark", "Julia Lewis",
    "Kevin Hall", "Laura Allen", "Mike Young", "Nina King", "Oscar Wright",
    "Paul Scott", "Quincy Adams", "Rachel Green", "Steve Rogers", "Tony Stark",
    "Natasha Romanoff", "Bruce Banner", "Clint Barton", "Thor Odinson", "Wanda Maximoff",
    "Stephen Strange", "Peter Parker", "Carol Danvers", "Scott Lang", "Hope van Dyne"
];

const Highlighter = ({ text, highlight }) => {
    if (!highlight.trim()) {
        return <span>{text}</span>;
    }

    // Split text based on highlight (case-insensitive)
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);

    return (
        <span>
            {parts.map((part, i) =>
                regex.test(part) ? (
                    <span key={i} className="bg-yellow-500/30 text-yellow-200 font-bold px-0.5 rounded">
                        {part}
                    </span>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </span>
    );
};

export default function SearchApp() {
    const [query, setQuery] = useState('');

    const filteredNames = useMemo(() => {
        if (!query) return NAMES;
        return NAMES.filter(name => name.toLowerCase().includes(query.toLowerCase()));
    }, [query]);

    return (
        <div className="max-w-2xl mx-auto h-full flex flex-col">
            {/* Search Bar */}
            <div className="relative mb-6">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <Search size={20} />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a user..."
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl py-4 pl-12 pr-4 text-lg text-white outline-none focus:border-blue-500 shadow-lg"
                    autoFocus
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300 font-mono border border-slate-600">
                        {filteredNames.length} results
                    </span>
                </div>
            </div>

            {/* Results List */}
            <div className="flex-1 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden flex flex-col min-h-[400px]">
                {filteredNames.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p className="text-lg">No matches found for "{query}"</p>
                    </div>
                ) : (
                    <div className="overflow-y-auto custom-scrollbar p-2">
                        <div className="grid grid-cols-1 gap-2">
                            {filteredNames.map((name, index) => (
                                <div
                                    key={index}
                                    className="bg-slate-800 hover:bg-slate-700/80 p-4 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-all flex items-center gap-4 group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                                        {name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <span className="text-lg text-slate-200 group-hover:text-white transition-colors">
                                        <Highlighter text={name} highlight={query} />
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
