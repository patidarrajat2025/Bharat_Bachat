import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, UserRound } from 'lucide-react';
import { api } from './api';
import { PageTitle } from './components/ui/PageTitle';
import { SearchField } from './components/ui/SearchField';

type Activity = { userId: string; name: string; lastLoginAt: string | null };

function formatIst(value: string | null | undefined): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h12',
  }).formatToParts(date);
  const part = (type: string) => parts.find(p => p.type === type)?.value || '';
  return `${part('day')} ${part('month')} ${part('year')} ${part('hour')} ${part('minute')} ${part('dayPeriod').toUpperCase()}`;
}

export function UserActivity() {
  const [rows, setRows] = useState<Activity[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try { setRows(await api.userActivity()); }
    catch (e: any) { setError(e?.message || 'Unable to load user activity.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return needle ? rows.filter(row => String(row.name || '').toLocaleLowerCase().includes(needle)) : rows;
  }, [rows, query]);

  return <>
    <PageTitle title="User Activity" subtitle="Latest successful login for each user" />
    <section className="card">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0"><h2 className="font-black text-slate-900">Login history</h2><p className="mt-1 text-xs text-slate-500">{rows.length} users · Latest login first · India Standard Time</p></div>
        <button type="button" className="btn-secondary self-start sm:self-auto" onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? 'animate-spin' : ''}/> Refresh</button>
      </div>
      <div className="mb-4"><SearchField value={query} onChange={setQuery} placeholder="Search by name" /></div>
      {loading ? <div className="py-12 text-center text-sm text-slate-500">Loading user activity…</div>
        : error ? <div className="py-8 text-center"><p className="text-sm text-red-600">{error}</p><button className="btn-secondary mt-3" onClick={() => void load()}>Try again</button></div>
        : filtered.length === 0 ? <div className="py-12 text-center"><span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500"><UserRound size={22}/></span><p className="font-bold text-slate-700">{query ? 'No matching users' : 'No login activity yet'}</p><p className="mt-1 text-sm text-slate-500">{query ? 'Try a different name.' : 'Successful logins will appear here.'}</p></div>
        : <div className="divide-y divide-slate-100">{filtered.map(row => <div key={row.userId} className="flex min-w-0 items-center justify-between gap-3 py-4 first:pt-1 last:pb-1"><div className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><UserRound size={19}/></span><div className="min-w-0"><p className="truncate text-sm font-bold text-slate-900">{row.name || 'Unnamed user'}</p></div></div><div className="shrink-0 text-right"><p className="text-xs font-semibold tabular-nums text-slate-700 sm:text-sm">{formatIst(row.lastLoginAt)}</p><p className="mt-1 text-[10px] uppercase tracking-wide text-slate-400">Last login (IST)</p></div></div>)}</div>}
    </section>
  </>;
}
