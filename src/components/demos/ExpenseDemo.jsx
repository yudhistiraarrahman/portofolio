import { useState } from 'react';
import { Plus, Trash2, Wallet } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const initialExpenses = [
  { id: 1, title: 'Kopi & Sarapan', category: 'Food', amount: 28000 },
  { id: 2, title: 'Print Skripsi Bab 1-3', category: 'Campus', amount: 45000 },
  { id: 3, title: 'Top-up Transport', category: 'Transport', amount: 50000 },
];

const MONTHLY_BUDGET = 1500000;

export default function ExpenseDemo() {
  const { lang } = useLanguage();
  const [expenses, setExpenses] = useState(initialExpenses);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [filter, setFilter] = useState('All');

  const addExpense = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!title.trim() || !num || num <= 0) return;
    setExpenses((prev) => [{ id: Date.now(), title: title.trim(), category, amount: num }, ...prev]);
    setTitle('');
    setAmount('');
  };

  const removeExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = Math.max(0, MONTHLY_BUDGET - totalSpent);
  const visible = filter === 'All' ? expenses : expenses.filter((e) => e.category === filter);

  const formatIDR = (val) => `Rp ${val.toLocaleString('id-ID')}`;

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* Summary Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
          <span className="text-xs text-slate-400">
            {lang === 'id' ? 'Total Pengeluaran' : 'Total Spent'}
          </span>
          <p className="mt-1 font-mono text-xl font-bold text-rose-400">{formatIDR(totalSpent)}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{lang === 'id' ? 'Sisa Anggaran' : 'Remaining Budget'}</span>
            <Wallet className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-1 font-mono text-xl font-bold text-emerald-400">{formatIDR(remaining)}</p>
        </div>
      </div>

      {/* Add Form */}
      <form onSubmit={addExpense} className="grid gap-2 sm:grid-cols-12">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={lang === 'id' ? 'Nama pengeluaran...' : 'Expense title...'}
          className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none sm:col-span-5"
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Rp"
          className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none sm:col-span-3"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200 focus:outline-none sm:col-span-2"
        >
          <option value="Food">Food</option>
          <option value="Campus">Campus</option>
          <option value="Transport">Transport</option>
          <option value="Other">Other</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-cyan-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400 sm:col-span-2"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === 'id' ? 'Catat' : 'Add'}</span>
        </button>
      </form>

      {/* Filter & List */}
      <div>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {['All', 'Food', 'Campus', 'Transport', 'Other'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                filter === cat
                  ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/40'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-sm"
            >
              <div>
                <p className="font-medium text-white">{item.title}</p>
                <span className="text-[11px] text-slate-400">{item.category}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-cyan-300">
                  {formatIDR(item.amount)}
                </span>
                <button
                  onClick={() => removeExpense(item.id)}
                  aria-label="Delete expense"
                  className="text-slate-500 transition hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
