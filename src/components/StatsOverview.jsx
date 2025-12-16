import { motion } from 'framer-motion';

export function StatsOverview({ total, completed, open }) {
    return (
        <div className="grid grid-cols-3 gap-4 mb-8">
            <StatCard label="Total Tasks" value={total} color="bg-indigo-500/10 border-indigo-500/20 text-indigo-200" delay={0} />
            <StatCard label="Completed" value={completed} color="bg-emerald-500/10 border-emerald-500/20 text-emerald-200" delay={0.1} />
            <StatCard label="Open" value={open} color="bg-rose-500/10 border-rose-500/20 text-rose-200" delay={0.2} />
        </div>
    );
}

function StatCard({ label, value, color, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className={`p-6 rounded-3xl border backdrop-blur-xl ${color} flex flex-col items-start justify-between min-h-[120px]`}
        >
            <span className="text-white/40 text-sm uppercase tracking-wider font-medium">{label}</span>
            <span className="text-4xl md:text-5xl font-light mt-2">{value}</span>
        </motion.div>
    );
}
