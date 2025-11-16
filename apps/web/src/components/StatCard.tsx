import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
}

export const StatCard = ({ label, value, trend }: StatCardProps) => (
  <Card>
    <p className="text-sm text-slate-500">{label}</p>
    <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
    {trend && <p className="text-xs text-emerald-600 mt-2">{trend}</p>}
  </Card>
);
