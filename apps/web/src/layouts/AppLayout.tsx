import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import { Button } from '../components/Button';

export const AppLayout = () => {
  const { user, signOut } = useAuth();
  const links = [
    { to: '/', label: 'Dashboard' },
    { to: '/requests', label: 'Requests' },
    { to: '/media', label: 'Media' },
    { to: '/reporting', label: 'Reporting' },
    { to: '/team', label: 'Team' },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-slate-100 p-6">
        <div className="text-2xl font-semibold text-brand-600">MyBrandPackage</div>
        <nav className="mt-10 flex-1 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-2 text-sm font-medium ${
                  isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-2">
          <p className="text-xs uppercase text-slate-500">Signed in</p>
          <p className="text-sm font-medium text-slate-800">{user?.displayName}</p>
          <Button variant="secondary" onClick={signOut} className="w-full">
            Sign out
          </Button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white shadow-sm">
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <p className="text-lg font-semibold text-slate-900">{user?.displayName}</p>
          </div>
          <Button size="sm" onClick={signOut}>
            Sign out
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
