import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const TABS = ['All', 'Active', 'Completed'];

export function FilterBar({ searchQuery, setSearchQuery, activeTab, setActiveTab }) {
    return (
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">

            {/* Search Input */}
            <div className="relative w-full md:w-auto md:min-w-[300px] group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by keyword..."
                    className="w-full bg-black/20 text-white pl-12 pr-4 py-3 rounded-2xl border border-white/5 focus:border-indigo-500/50 outline-none transition-all placeholder:text-white/20"
                />
            </div>

            {/* Tabs */}
            <div className="flex bg-black/20 p-1 rounded-2xl border border-white/5">
                {TABS.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className="relative px-6 py-2 rounded-xl text-sm font-medium transition-colors z-10"
                    >
                        {activeTab === tab ? (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 bg-white/10 rounded-xl"
                                initial={false}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        ) : null}
                        <span className={activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/70'}>
                            {tab}
                        </span>
                    </button>
                ))}
            </div>

        </div>
    );
}
