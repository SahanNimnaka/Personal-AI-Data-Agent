import { useMemo } from 'react';
import type { PageId } from '../components/Layout';
import StatCard from '../components/StatCard';
import { useDataset } from '../context/DatasetContext';

interface Props { onNavigate: (page: PageId) => void; }

const actions: { id: PageId; title: string; description: string; icon: string }[] = [
  { id: 'profile', title: 'Profile your data', description: 'Understand columns, types, missing values, and duplicates.', icon: '◌' },
  { id: 'charts', title: 'Build a chart', description: 'Turn your columns into a clear, presentation-ready visual.', icon: '▥' },
  { id: 'agent', title: 'Ask the AI agent', description: 'Explore your dataset with plain-language questions.', icon: '✦' },
  { id: 'reports', title: 'Export a report', description: 'Package the analyses you have run into one shareable file.', icon: '↗' },
];

export default function DashboardPage({ onNavigate }: Props) {
  const { preview, results } = useDataset();
  const missing = useMemo(() => preview?.columns.reduce((sum, column) => sum + column.missing_values, 0) ?? 0, [preview]);
  const completed = Object.keys(results).length;

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-8 text-white shadow-xl sm:px-10 sm:py-10">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Personal AI Data Agent</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Make better decisions with your data.</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Upload a CSV, uncover the story inside it, and move from raw rows to useful answers in minutes.</p>
          <button onClick={() => onNavigate(preview ? 'profile' : 'upload')} className="mt-7 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300">{preview ? 'Continue exploring' : 'Upload your first dataset'} <span aria-hidden="true">→</span></button>
        </div>
      </section>

      {preview ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Active dataset</p><h2 className="mt-1 text-2xl font-bold text-slate-900">{preview.filename}</h2></div><button onClick={() => onNavigate('upload')} className="text-sm font-semibold text-blue-600 hover:text-blue-700">View dataset →</button></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4"><StatCard label="Rows" value={preview.rows.toLocaleString()} accent /><StatCard label="Columns" value={String(preview.columns_count)} /><StatCard label="Missing values" value={missing.toLocaleString()} /><StatCard label="Analyses run" value={`${completed}/6`} /></div>
        </section>
      ) : (
        <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-sm text-blue-900"><p className="font-semibold">Your workspace is ready.</p><p className="mt-1 text-blue-800">Start with a CSV export from Excel, Google Sheets, or your database. Your data stays in this analysis session.</p></section>
      )}

      <section><div className="mb-4"><h2 className="text-xl font-bold text-slate-900">What would you like to do?</h2><p className="mt-1 text-sm text-slate-500">Jump into the next step of your analysis.</p></div><div className="grid gap-4 sm:grid-cols-2">{actions.map((action) => <button key={action.id} onClick={() => onNavigate(action.id)} className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl font-bold text-blue-600">{action.icon}</span><h3 className="mt-4 font-semibold text-slate-900">{action.title} <span className="text-blue-500 transition group-hover:translate-x-1">→</span></h3><p className="mt-1 text-sm leading-5 text-slate-500">{action.description}</p></button>)}</div></section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-900">Your analysis toolkit</h2><div className="mt-4 grid gap-4 text-sm text-slate-600 sm:grid-cols-3"><div><p className="font-medium text-slate-800">Explore</p><p className="mt-1">Profiling, descriptive statistics, grouping, and correlations.</p></div><div><p className="font-medium text-slate-800">Validate</p><p className="mt-1">Detect outliers and compare machine-learning models.</p></div><div><p className="font-medium text-slate-800">Communicate</p><p className="mt-1">Ask questions naturally and export polished reports.</p></div></div></section>
    </div>
  );
}
