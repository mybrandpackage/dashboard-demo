import { Outlet } from 'react-router-dom';

export const AuthLayout = () => (
  <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col items-center justify-center bg-brand-600 text-white p-12">
        <div className="max-w-sm space-y-6">
          <h2 className="text-4xl font-bold">MyBrandPackage Portal</h2>
          <p className="text-lg text-brand-100">
            Launch campaigns, manage requests, and organize your media library from a single experience built for both DIY and
            premium clients.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center p-8 bg-white">
        <Outlet />
      </div>
  </div>
);
