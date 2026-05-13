import { Outlet } from '@tanstack/react-router';
import { Navbar } from './Navbar.tsx';
import { Footer } from './Footer.tsx';

export const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
