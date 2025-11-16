import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout } from './layouts/AuthLayout';
import { AppLayout } from './layouts/AppLayout';
import { SignIn } from './features/auth/SignIn';
import { SignUp } from './features/auth/SignUp';
import { Dashboard } from './features/dashboard/Dashboard';
import { RequestsBoard } from './features/requests/RequestsBoard';
import { MediaLibrary } from './features/media/MediaLibrary';
import { Reporting } from './features/reporting/Reporting';
import { TeamManagement } from './features/team/TeamManagement';
import { RequireAuth } from './features/auth/RequireAuth';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'requests', element: <RequestsBoard /> },
      { path: 'media', element: <MediaLibrary /> },
      { path: 'reporting', element: <Reporting /> },
      { path: 'team', element: <TeamManagement /> },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />, 
    children: [
      { path: 'signin', element: <SignIn /> },
      { path: 'signup', element: <SignUp /> },
    ],
  },
]);

export default router;
