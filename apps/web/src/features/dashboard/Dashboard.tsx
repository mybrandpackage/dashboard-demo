import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';
import { Table } from '../../components/Table';

export const Dashboard = () => {
  const { data: clients } = useQuery({ queryKey: ['clients'], queryFn: async () => (await api.get('/clients')).data });
  const ownerMetrics = [
    { label: 'Active clients', value: clients?.length ? String(clients.length) : '0', trend: '+2 this month' },
    { label: 'Open requests', value: '12', trend: '5 awaiting review' },
    { label: 'Media assets added', value: '432', trend: '+48 this week' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Unified dashboard</h1>
        <p className="text-slate-600">Monitor every tier of MyBrandPackage from one responsive workspace.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {ownerMetrics.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Client accounts</h2>
              <p className="text-sm text-slate-500">Owners and admins can inspect subscriptions at a glance.</p>
            </div>
          </div>
          <Table className="mt-6">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="pb-2 font-medium">Client</th>
                <th className="pb-2 font-medium">Tier</th>
                <th className="pb-2 font-medium">Industry</th>
              </tr>
            </thead>
            <tbody>
              {clients?.map((client: any) => (
                <tr key={client.id} className="border-t border-slate-100">
                  <td className="py-3 font-medium text-slate-900">{client.name}</td>
                  <td className="py-3 capitalize">{client.tier}</td>
                  <td className="py-3">{client.industry || '—'}</td>
                </tr>
              )) || (
                <tr>
                  <td colSpan={3} className="py-4 text-center text-slate-500">
                    Loading clients…
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Workstream summary</h2>
          <ul className="mt-4 space-y-4">
            {[
              { title: 'DIY queue', detail: '4 requests ready for kickoff', tone: 'text-amber-600' },
              { title: 'Premium production', detail: '3 assets awaiting client approval', tone: 'text-slate-600' },
              { title: 'Media audits', detail: '12 files flagged for review', tone: 'text-rose-600' },
            ].map((item) => (
              <li key={item.title} className="rounded-2xl border border-slate-100 p-4">
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className={`text-sm ${item.tone}`}>{item.detail}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
};
