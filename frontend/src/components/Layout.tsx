import { useState, type ReactNode } from 'react';

export type PageId = 'dashboard' | 'upload' | 'profile' | 'descriptive' | 'group' | 'charts' | 'correlations' | 'outliers' | 'agent' | 'ml' | 'reports';

const NAV_ITEMS: { id: PageId; label: string; icon: string; group: string }[] = [
  { id: 'dashboard', label: 'Overview', icon: '⌂', group: 'Workspace' },
  { id: 'upload', label: 'Dataset', icon: '⇧', group: 'Workspace' },
  { id: 'profile', label: 'Profiling', icon: '◌', group: 'Analyze' },
  { id: 'descriptive', label: 'Descriptive', icon: '∑', group: 'Analyze' },
  { id: 'group', label: 'Group analysis', icon: '≡', group: 'Analyze' },
  { id: 'charts', label: 'Charts', icon: '▥', group: 'Analyze' },
  { id: 'correlations', label: 'Correlations', icon: '⌁', group: 'Validate' },
  { id: 'outliers', label: 'Outliers', icon: '!', group: 'Validate' },
  { id: 'ml', label: 'Machine learning', icon: '✦', group: 'Validate' },
  { id: 'agent', label: 'AI Agent', icon: '◉', group: 'Communicate' },
  { id: 'reports', label: 'Reports', icon: '↗', group: 'Communicate' },
];

interface Props { active: PageId; onNavigate: (page: PageId) => void; datasetLabel: string | null; children: ReactNode; }

export default function Layout({ active, onNavigate, datasetLabel, children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const nav = <nav className="space-y-5 p-3">{['Workspace', 'Analyze', 'Validate', 'Communicate'].map((group) => <div key={group}><p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">{group}</p><div className="space-y-1">{NAV_ITEMS.filter((item) => item.group === group).map((item) => <button key={item.id} onClick={() => { onNavigate(item.id); setSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${active === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/20' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}><span className="w-5 text-center text-base opacity-80">{item.icon}</span>{item.label}</button>)}</div></div>)}</nav>;
  const brand = <div className="border-b border-slate-800 px-5 py-5"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 font-bold text-white shadow-lg shadow-blue-950/30">✦</div><div><h1 className="text-base font-bold text-white">AI Data Agent</h1><p className="text-[11px] text-slate-400">Personal analysis workspace</p></div></div></div>;
  return <div className="min-h-screen bg-slate-50 text-slate-900"><aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-slate-950 lg:flex">{brand}{nav}<div className="mt-auto border-t border-slate-800 px-5 py-4 text-[11px] text-slate-500">Private session · CSV analysis</div></aside>
    {sidebarOpen && <div className="fixed inset-0 z-40 lg:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} /><aside className="absolute inset-y-0 left-0 w-64 bg-slate-950">{brand}{nav}</aside></div>}
    <div className="lg:pl-64"><header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:px-6"><button onClick={() => setSidebarOpen(true)} className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><span className="block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" /></button><div className="min-w-0"><h2 className="text-base font-semibold text-slate-800">{NAV_ITEMS.find((item) => item.id === active)?.label}</h2>{datasetLabel && <p className="max-w-[55vw] truncate text-xs text-slate-500">{datasetLabel}</p>}</div><div className="ml-auto hidden items-center gap-2 text-xs text-slate-400 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500" />Session ready</div></header><main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main></div></div>;
}
