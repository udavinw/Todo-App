import { useState, useEffect } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { StatsOverview } from './components/StatsOverview';
import { FilterBar } from './components/FilterBar';
import { AnimatePresence, motion, Reorder } from 'framer-motion';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('modern-dashboard-todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    localStorage.setItem('modern-dashboard-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, category = 'personal', priority = 'low') => {
    setTodos([
      { id: Date.now(), text, completed: false, category, priority },
      ...todos
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const handleReorder = (newOrder) => {
    // Only apply reorder if in 'All' or 'Active' view without search filter
    // to strictly match the visual list with state
    const isReorderEnabled = activeTab === 'All' && !searchQuery.trim();
    if (isReorderEnabled) {
      setTodos(newOrder);
    }
  };

  // Filter Logic
  const filteredTodos = todos.filter(t => {
    if (activeTab === 'Active' && t.completed) return false;
    if (activeTab === 'Completed' && !t.completed) return false;
    if (searchQuery.trim()) {
      return t.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category?.includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen relative flex flex-col items-center bg-[#020617] text-white selection:bg-indigo-500/30 overflow-x-hidden p-6 md:p-12">

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[20%] w-[60vw] h-[60vw] bg-indigo-900/10 rounded-full blur-[150px]" />
      </div>

      <div className="w-full max-w-5xl z-10">

        <header className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-2"
          >
            Shape your day with intent
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-lg"
          >
            Capture, prioritize, and close loops fast. Built for focus.
          </motion.p>
        </header>

        <StatsOverview total={totalCount} completed={completedCount} open={activeCount} />

        <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 md:p-10 shadow-2xl">

          <div className="mb-8">
            <h2 className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1 ml-1">Add Task</h2>
            <div className="text-2xl font-medium mb-6">Quick capture</div>
            <TodoInput onAdd={addTodo} />
          </div>

          <div className="border-t border-white/5 my-8"></div>

          <FilterBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {filteredTodos.length === 0 ? (
            <div className="text-center py-20 opacity-30">
              <p>No tasks found.</p>
            </div>
          ) : (
            <Reorder.Group
              axis="y"
              values={filteredTodos}
              onReorder={handleReorder}
              className="space-y-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredTodos.map(todo => (
                  <div key={todo.id} className="relative">
                    <TodoItem
                      todo={todo}
                      onToggle={toggleTodo}
                      onDelete={deleteTodo}
                      isDraggable={true}
                    />
                  </div>
                ))}
              </AnimatePresence>
            </Reorder.Group>
          )}

          {/* Footer Actions */}
          {completedCount > 0 && (
            <div className="flex justify-end mt-8 pt-6 border-t border-white/5">
              <button
                onClick={clearCompleted}
                className="px-6 py-2 rounded-xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-400 text-white/40 text-sm font-medium transition-all"
              >
                Clear completed
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;
