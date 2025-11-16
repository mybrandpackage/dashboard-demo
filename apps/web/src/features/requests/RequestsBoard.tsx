import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const statusColumns: { key: string; title: string }[] = [
  { key: 'new', title: 'Intake' },
  { key: 'in-progress', title: 'Production' },
  { key: 'review', title: 'Review' },
  { key: 'complete', title: 'Complete' },
];

export const RequestsBoard = () => {
  const { data: requests } = useQuery({ queryKey: ['requests'], queryFn: async () => (await api.get('/clients')).data });
  const exampleCards = statusColumns.map((col, index) => ({
    id: col.key,
    status: col.key,
    title: `${col.title} request`,
    client: index % 2 === 0 ? 'Premium Labs' : 'DIY Rockets',
    due: 'May 18',
  }));

  const grouped = statusColumns.map((column) => ({
    ...column,
    items: exampleCards.filter((card) => card.status === column.key),
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Requests</h1>
          <p className="text-slate-600">DIY users see only their workspace while premium clients collaborate with the team.</p>
        </div>
        <Button>Create request</Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-4">
        {grouped.map((column) => (
          <div key={column.key} className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700 uppercase">{column.title}</p>
              <span className="text-xs text-slate-500">{column.items.length}</span>
            </div>
            <div className="space-y-3">
              {column.items.map((card) => (
                <Card key={card.id} className="space-y-2">
                  <p className="text-sm font-semibold text-slate-900">{card.title}</p>
                  <p className="text-xs text-slate-500">{card.client}</p>
                  <span className="inline-flex text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">Due {card.due}</span>
                </Card>
              ))}
              {column.items.length === 0 && <Card padding="sm" className="text-sm text-slate-500">No items</Card>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
