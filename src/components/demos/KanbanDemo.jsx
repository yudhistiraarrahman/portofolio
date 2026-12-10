import { useState } from 'react';
import { Plus, ArrowRight, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const initialTasks = [
  { id: 1, title: 'Setup JWT Auth API', priority: 'High', status: 'done' },
  { id: 2, title: 'Build Responsive Navbar', priority: 'Medium', status: 'inprogress' },
  { id: 3, title: 'Write Unit Tests', priority: 'Low', status: 'todo' },
  { id: 4, title: 'Deploy to Vercel', priority: 'Medium', status: 'todo' },
];

export default function KanbanDemo() {
  const { lang } = useLanguage();
  const [tasks, setTasks] = useState(initialTasks);
  const [newTitle, setNewTitle] = useState('');
  const [priority, setPriority] = useState('Medium');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: newTitle.trim(), priority, status: 'todo' },
    ]);
    setNewTitle('');
  };

  const advanceTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextStatus =
          task.status === 'todo' ? 'inprogress' : task.status === 'inprogress' ? 'done' : 'todo';
        return { ...task, status: nextStatus };
      })
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const columns = [
    { key: 'todo', label: 'To Do', dot: 'bg-slate-400' },
    { key: 'inprogress', label: 'In Progress', dot: 'bg-cyan-400' },
    { key: 'done', label: 'Done', dot: 'bg-emerald-400' },
  ];

  const priorityBadge = {
    High: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    Low: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* Add Task Bar */}
      <form onSubmit={addTask} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={lang === 'id' ? 'Tambah tugas baru...' : 'Add a new sprint task...'}
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
        />
        <div className="flex gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            <Plus className="h-4 w-4" />
            <span>{lang === 'id' ? 'Tambah' : 'Add'}</span>
          </button>
        </div>
      </form>

      {/* Columns */}
      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.key);
          return (
            <div
              key={col.key}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${col.dot}`} />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    {col.label}
                  </h4>
                </div>
                <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-400">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-lg border border-slate-800 bg-slate-900/90 p-3"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${priorityBadge[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        aria-label="Delete task"
                        className="text-slate-500 transition hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-slate-100">{task.title}</p>
                    <button
                      onClick={() => advanceTask(task.id)}
                      className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                      <span>{lang === 'id' ? 'Pindah Status' : 'Move Next'}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <p className="py-4 text-center text-xs text-slate-600">
                    {lang === 'id' ? 'Kosong' : 'Empty'}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
