import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const roles = [
  { label: 'Owner', description: 'Full authority and billing settings.' },
  { label: 'Admin', description: 'Manages clients, plans, and operational settings.' },
  { label: 'Sub User', description: 'Assigned internal creative resources.' },
  { label: 'DIY Account Owner', description: 'Self-service business owner.' },
  { label: 'DIY Team Member', description: 'Invited collaborator with scoped permissions.' },
  { label: 'Premium Client', description: 'Done-for-you client with collaboration threads.' },
];

export const TeamManagement = () => (
  <div className="space-y-8">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Team management</h1>
        <p className="text-slate-600">Invite internal staff or client members and align permissions to each tier.</p>
      </div>
      <Button>Invite member</Button>
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      {roles.map((role) => (
        <Card key={role.label} className="space-y-2">
          <p className="text-sm font-semibold text-slate-900">{role.label}</p>
          <p className="text-sm text-slate-600">{role.description}</p>
        </Card>
      ))}
    </div>
  </div>
);
