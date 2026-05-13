import { Outlet } from '@tanstack/react-router';
import { Toaster } from 'sonner';

export const RootLayout = () => {
  return (
    <div className="min-h-screen">
      <Toaster position="top-center" richColors />
      <Outlet />
    </div>
  );
};
