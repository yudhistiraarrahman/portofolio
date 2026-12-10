import { useState } from 'react';
import { Activity, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function MlPredictorDemo() {
  const { lang } = useLanguage();
  const [age, setAge] = useState(32);
  const [bp, setBp] = useState(118);
  const [chol, setChol] = useState(185);
  const [bmi, setBmi] = useState(23.5);

  // Simulated logistic scoring model
  const rawScore =
    (age - 20) * 0.45 +
    Math.max(0, bp - 110) * 0.55 +
    Math.max(0, chol - 170) * 0.25 +
    Math.max(0, bmi - 22) * 1.4;
  const riskPercent = Math.min(96, Math.max(6, Math.round(rawScore)));

  const riskCategory =
    riskPercent < 30
      ? {
          label: lang === 'id' ? 'Risiko Rendah' : 'Low Risk',
          color: 'text-emerald-400',
          bar: 'bg-emerald-500',
          badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
          tip:
            lang === 'id'
              ? 'Pertahankan pola makan seimbang dan olahraga rutin 150 menit/minggu.'
              : 'Maintain a balanced diet and 150 mins/week of regular physical activity.',
          Icon: ShieldCheck,
        }
      : riskPercent < 60
      ? {
          label: lang === 'id' ? 'Risiko Sedang' : 'Moderate Risk',
          color: 'text-amber-400',
          bar: 'bg-amber-500',
          badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
          tip:
            lang === 'id'
              ? 'Disarankan mengurangi asupan natrium & lemak jenuh serta cek rutin.'
              : 'Consider reducing sodium & saturated fats and scheduling routine checkups.',
          Icon: Activity,
        }
      : {
          label: lang === 'id' ? 'Risiko Tinggi' : 'High Risk',
          color: 'text-rose-400',
          bar: 'bg-rose-500',
          badge: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
          tip:
            lang === 'id'
              ? 'Segera konsultasikan hasil pemeriksaan klinis dengan dokter spesialis.'
              : 'Consult a healthcare specialist promptly for clinical evaluation.',
          Icon: AlertTriangle,
        };

  const StatusIcon = riskCategory.Icon;

  return (
    <div className="grid gap-6 p-4 sm:p-6 md:grid-cols-12">
      {/* Sliders */}
      <div className="space-y-4 md:col-span-7">
        <div>
          <div className="mb-1 flex justify-between text-xs font-medium text-slate-300">
            <span>{lang === 'id' ? 'Usia (Tahun)' : 'Age (Years)'}</span>
            <span className="font-mono text-cyan-400">{age}</span>
          </div>
          <input
            type="range"
            min="18"
            max="80"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-medium text-slate-300">
            <span>{lang === 'id' ? 'Tekanan Darah Sistolik (mmHg)' : 'Systolic BP (mmHg)'}</span>
            <span className="font-mono text-cyan-400">{bp} mmHg</span>
          </div>
          <input
            type="range"
            min="90"
            max="190"
            value={bp}
            onChange={(e) => setBp(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-medium text-slate-300">
            <span>{lang === 'id' ? 'Kolesterol Total (mg/dL)' : 'Total Cholesterol (mg/dL)'}</span>
            <span className="font-mono text-cyan-400">{chol} mg/dL</span>
          </div>
          <input
            type="range"
            min="130"
            max="300"
            value={chol}
            onChange={(e) => setChol(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-medium text-slate-300">
            <span>Body Mass Index (BMI)</span>
            <span className="font-mono text-cyan-400">{bmi}</span>
          </div>
          <input
            type="range"
            min="16"
            max="40"
            step="0.5"
            value={bmi}
            onChange={(e) => setBmi(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>
      </div>

      {/* Prediction Output */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/80 p-5 md:col-span-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {lang === 'id' ? 'Hasil Prediksi Model' : 'Model Prediction Output'}
          </span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={`font-mono text-4xl font-extrabold ${riskCategory.color}`}>
              {riskPercent}%
            </span>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full transition-all duration-300 ${riskCategory.bar}`}
              style={{ width: `${riskPercent}%` }}
            />
          </div>

          <div
            className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${riskCategory.badge}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            <span>{riskCategory.label}</span>
          </div>
        </div>

        <p className="mt-4 border-t border-slate-800 pt-3 text-xs leading-relaxed text-slate-400">
          {riskCategory.tip}
        </p>
      </div>
    </div>
  );
}
