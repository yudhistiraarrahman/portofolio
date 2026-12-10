import { useState, useRef } from 'react';
import { Play, Shuffle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const createRandomArray = () =>
  Array.from({ length: 14 }, () => Math.floor(Math.random() * 80) + 15);

export default function AlgoVizDemo() {
  const { lang } = useLanguage();
  const [array, setArray] = useState(createRandomArray);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [activeIndices, setActiveIndices] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });
  const stopRef = useRef(false);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const randomize = () => {
    if (sorting) return;
    setArray(createRandomArray());
    setActiveIndices([]);
    setStats({ comparisons: 0, swaps: 0 });
  };

  const runSort = async () => {
    if (sorting) return;
    setSorting(true);
    stopRef.current = false;
    const arr = [...array];
    let comparisons = 0;
    let swaps = 0;

    if (algorithm === 'bubble') {
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          if (stopRef.current) break;
          setActiveIndices([j, j + 1]);
          comparisons++;
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swaps++;
            setArray([...arr]);
          }
          setStats({ comparisons, swaps });
          await sleep(75);
        }
      }
    } else if (algorithm === 'selection') {
      for (let i = 0; i < arr.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
          setActiveIndices([minIdx, j]);
          comparisons++;
          if (arr[j] < arr[minIdx]) minIdx = j;
          setStats({ comparisons, swaps });
          await sleep(75);
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          swaps++;
          setArray([...arr]);
          setStats({ comparisons, swaps });
        }
      }
    } else {
      for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          setActiveIndices([j, j + 1]);
          comparisons++;
          arr[j + 1] = arr[j];
          swaps++;
          j--;
          setArray([...arr]);
          setStats({ comparisons, swaps });
          await sleep(75);
        }
        arr[j + 1] = key;
        setArray([...arr]);
      }
    }

    setActiveIndices([]);
    setSorting(false);
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={algorithm}
            disabled={sorting}
            onChange={(e) => setAlgorithm(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
          </select>

          <button
            onClick={runSort}
            disabled={sorting}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{sorting ? (lang === 'id' ? 'Berjalan...' : 'Sorting...') : 'Start'}</span>
          </button>

          <button
            onClick={randomize}
            disabled={sorting}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 disabled:opacity-50"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'Acak' : 'Shuffle'}</span>
          </button>
        </div>

        <div className="flex gap-4 font-mono text-xs text-slate-400">
          <span>
            Comparisons: <strong className="text-cyan-400">{stats.comparisons}</strong>
          </span>
          <span>
            Swaps: <strong className="text-violet-400">{stats.swaps}</strong>
          </span>
        </div>
      </div>

      {/* Bars */}
      <div className="flex h-48 items-end justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-4 sm:gap-2">
        {array.map((val, idx) => {
          const isHighlighted = activeIndices.includes(idx);
          return (
            <div key={idx} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-md transition-all duration-100 ${
                  isHighlighted
                    ? 'bg-gradient-to-t from-violet-500 to-cyan-400'
                    : 'bg-slate-700'
                }`}
                style={{ height: `${val * 1.6}px` }}
              />
              <span className="hidden font-mono text-[10px] text-slate-500 sm:inline">
                {val}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
