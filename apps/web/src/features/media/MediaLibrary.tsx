import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const filters = ['All', 'Video', 'Image', 'Document'];

export const MediaLibrary = () => {
  const { data: files } = useQuery({ queryKey: ['media'], queryFn: async () => (await api.get('/clients')).data });
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState('All');

  const placeholderAssets = Array.from({ length: 8 }).map((_, index) => ({
    id: `asset-${index}`,
    name: `Campaign asset ${index + 1}`,
    type: index % 2 === 0 ? 'Image' : 'Video',
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Media library</h1>
          <p className="text-slate-600">Every upload is isolated per client while owners and admins have unified visibility.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={view === 'grid' ? 'primary' : 'secondary'} onClick={() => setView('grid')}
            aria-pressed={view === 'grid'}>
            Grid
          </Button>
          <Button variant={view === 'list' ? 'primary' : 'secondary'} onClick={() => setView('list')}
            aria-pressed={view === 'list'}>
            List
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            className={`px-4 py-2 rounded-full text-sm ${filter === item ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {view === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {placeholderAssets.map((asset) => (
            <Card key={asset.id} className="space-y-3">
              <div className="h-32 rounded-xl bg-slate-100" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{asset.name}</p>
                <p className="text-xs text-slate-500">{asset.type}</p>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="divide-y divide-slate-100">
          {placeholderAssets.map((asset) => (
            <div key={asset.id} className="py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{asset.name}</p>
                <p className="text-xs text-slate-500">{asset.type}</p>
              </div>
              <Button size="sm" variant="secondary">
                Link to request
              </Button>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};
