import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';

const chartData = [
  { label: 'Jan', value: 24 },
  { label: 'Feb', value: 32 },
  { label: 'Mar', value: 48 },
  { label: 'Apr', value: 41 },
];

export const Reporting = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Performance reporting</h1>
      <p className="text-slate-600">Owners capture system-wide metrics while client roles see only their account.</p>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard label="Leads" value="128" trend="+14 vs last period" />
      <StatCard label="Campaign velocity" value="9 active" trend="3 ready for review" />
      <StatCard label="Media utilization" value="76%" trend="Automations enabled" />
    </div>
    <Card>
      <h2 className="text-lg font-semibold text-slate-900">Snapshot</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {chartData.map((point) => (
          <div key={point.label} className="text-center">
            <div className="mx-auto h-32 w-12 rounded-2xl bg-brand-50 relative">
              <div className="absolute bottom-0 left-0 right-0 mx-auto w-12 rounded-2xl bg-brand-600" style={{ height: `${point.value * 2}px` }} />
            </div>
            <p className="mt-2 text-sm font-medium text-slate-600">{point.label}</p>
          </div>
        ))}
      </div>
    </Card>
  </div>
);
