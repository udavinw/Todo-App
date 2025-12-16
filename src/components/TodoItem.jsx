import { Trash2, GripVertical, Briefcase, User, ShoppingBag, Lightbulb } from 'lucide-react';
import { Reorder, useDragControls, motion } from 'framer-motion';
import { clsx } from 'clsx';

const CATEGORY_ICONS = {
    personal: User,
    work: Briefcase,
    shopping: ShoppingBag,
    ideas: Lightbulb,
};

const PRIORITY_COLORS = {
    high: 'bg-rose-500 shadow-rose-500/50',
    medium: 'bg-orange-500 shadow-orange-500/50',
    low: 'bg-slate-500 shadow-slate-500/50',
};

export function TodoItem({ todo, onToggle, onDelete, isDraggable = false }) {
    const controls = useDragControls();
    const Icon = CATEGORY_ICONS[todo.category] || User;

    const content = (
        <div
            className={clsx(
                "relative flex items-center p-4 md:p-6 rounded-3xl transition-all duration-500 overflow-hidden",
                todo.completed
                    ? "bg-white/[0.02]"
                    : "bg-white/[0.05] hover:bg-white/[0.08] shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10"
            )}
        >
            {/* Drag Handle (Only visible if draggable) */}
            {isDraggable && (
                <div
                    onPointerDown={(e) => controls.start(e)}
                    className="mr-2 md:mr-4 cursor-grab active:cursor-grabbing text-white/10 hover:text-white/40"
                >
                    <GripVertical size={20} />
                </div>
            )}

            {/* Selection Dot */}
            <button
                onClick={() => onToggle(todo.id)}
                className={clsx(
                    "w-6 h-6 rounded-full border-2 transition-all duration-500 flex items-center justify-center mr-4 md:mr-6",
                    todo.completed
                        ? "border-indigo-500 bg-indigo-500"
                        : "border-white/20 group-hover:border-white/40 group-hover:scale-110"
                )}
            >
                {todo.completed && <div className="w-2 h-2 rounded-full bg-white" />}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                    <span
                        className={clsx(
                            "text-lg md:text-2xl font-light transition-all duration-500 block truncate",
                            todo.completed ? "text-white/20 line-through" : "text-white/90"
                        )}
                    >
                        {todo.text}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    {/* Category Badge */}
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/5 text-[10px] md:text-xs font-medium text-white/50 uppercase tracking-wide">
                        <Icon size={12} />
                        <span>{todo.category || 'Personal'}</span>
                    </div>

                    {/* Priority Dot */}
                    {todo.priority && (
                        <div className="flex items-center gap-1.5" title={`${todo.priority} Priority`}>
                            <div className={`w-2 h-2 rounded-full ${PRIORITY_COLORS[todo.priority] || 'bg-slate-500'} shadow-[0_0_8px]`}></div>
                        </div>
                    )}

                    <span className="text-xs text-white/20 font-mono ml-auto mr-4">
                        {new Date(todo.id).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>

            {/* Delete Action */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(todo.id);
                }}
                className="p-3 md:p-4 text-white/20 hover:text-rose-400 transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
            >
                <Trash2 size={20} strokeWidth={1.5} />
            </button>

        </div>
    );

    if (isDraggable) {
        return (
            <Reorder.Item
                value={todo}
                dragListener={false}
                dragControls={controls}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileDrag={{ scale: 1.02, zIndex: 10 }}
                className="group relative mb-4"
            >
                {content}
            </Reorder.Item>
        );
    }

    // Non-draggable wrapper
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group relative mb-4"
        >
            {content}
        </motion.div>
    );
}
