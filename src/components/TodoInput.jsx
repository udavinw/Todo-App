import { useState } from 'react';
import { Plus, ArrowRight, Briefcase, User, ShoppingBag, Lightbulb, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
    { id: 'personal', icon: User, label: 'Personal', color: 'text-sky-400' },
    { id: 'work', icon: Briefcase, label: 'Work', color: 'text-violet-400' },
    { id: 'shopping', icon: ShoppingBag, label: 'Shopping', color: 'text-emerald-400' },
    { id: 'ideas', icon: Lightbulb, label: 'Ideas', color: 'text-amber-400' },
];

const PRIORITIES = [
    { id: 'low', color: 'bg-slate-500', label: 'Low' },
    { id: 'medium', color: 'bg-orange-500', label: 'Medium' },
    { id: 'high', color: 'bg-rose-500', label: 'High' },
];

export function TodoInput({ onAdd }) {
    const [text, setText] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [priority, setPriority] = useState(PRIORITIES[0]);
    const [isFocused, setIsFocused] = useState(false);
    const [showOptions, setShowOptions] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim(), category.id, priority.id);
            setText('');
            setShowOptions(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full mb-12 relative z-20">
            <div
                className={`
          flex flex-col p-2 rounded-[2rem] transition-all duration-500
          ${isFocused || showOptions ? 'bg-white/10 shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)] ring-1 ring-white/20' : 'bg-white/5 hover:bg-white/10 ring-1 ring-white/5'}
          backdrop-blur-2xl
        `}
            >
                <div className="flex items-center gap-4 p-2 relative">
                    {/* Main Input */}
                    <motion.div
                        animate={{ rotate: isFocused ? 90 : 0 }}
                        className="text-white/30 ml-2"
                    >
                        <Plus size={24} strokeWidth={1.5} />
                    </motion.div>

                    <input
                        type="text"
                        value={text}
                        onFocus={() => { setIsFocused(true); setShowOptions(true); }}
                        onBlur={() => setIsFocused(false)}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="What needs to be done?"
                        className="flex-1 bg-transparent text-xl md:text-2xl font-light text-white placeholder-white/20 outline-none caret-indigo-400 py-2"
                    />

                    <motion.button
                        initial={false}
                        animate={{
                            scale: text.trim() ? 1 : 0.8,
                            opacity: text.trim() ? 1 : 0
                        }}
                        type="submit"
                        disabled={!text.trim()}
                        className="p-3 rounded-full bg-white text-black hover:bg-indigo-50 shadow-lg shadow-white/10 transition-colors"
                    >
                        <ArrowRight size={20} />
                    </motion.button>
                </div>

                {/* Options Toolbar (Visible on focus/typing) */}
                <AnimatePresence>
                    {showOptions && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden px-4 pb-2"
                        >
                            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/5">

                                {/* Category Selector */}
                                <div className="flex gap-1 bg-black/20 p-1 rounded-xl">
                                    {CATEGORIES.map((cat) => (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => setCategory(cat)}
                                            className={`p-2 rounded-lg transition-colors ${category.id === cat.id ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'}`}
                                            title={cat.label}
                                        >
                                            <cat.icon size={16} />
                                        </button>
                                    ))}
                                </div>

                                {/* Priority Selector */}
                                <div className="flex items-center gap-2 bg-black/20 p-1.5 px-3 rounded-xl">
                                    <span className="text-xs text-white/40 font-medium">Priority</span>
                                    {PRIORITIES.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => setPriority(p)}
                                            className={`w-3 h-3 rounded-full transition-all ${p.color} ${priority.id === p.id ? 'ring-2 ring-white scale-125' : 'opacity-40 hover:opacity-100'}`}
                                            title={p.label}
                                        />
                                    ))}
                                </div>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </form>
    );
}
