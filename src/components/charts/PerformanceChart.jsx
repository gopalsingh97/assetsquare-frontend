import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
import { formatINR, formatCompactINR } from '@/utils/formatINR';

// rows: [{ name, invested (paise), value? (paise), payout? (paise) }]
// Only series the backend actually provides are drawn.
export function PerformanceChart({ rows }) {
  const has = (k) => rows.some((r) => r[k] != null);
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} tickFormatter={(s) => (s.length > 12 ? `${s.slice(0, 11)}…` : s)} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={formatCompactINR} width={64} />
          <Tooltip formatter={(v) => formatINR(v)} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="invested" name="Invested" fill="#0F2A4A" radius={[4, 4, 0, 0]} />
          {has('value') && <Bar dataKey="value" name="Est. value" fill="#10B981" radius={[4, 4, 0, 0]} />}
          {has('payout') && <Bar dataKey="payout" name="Payout" fill="#D4A017" radius={[4, 4, 0, 0]} />}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
