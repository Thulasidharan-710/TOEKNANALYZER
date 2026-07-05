import { Outlet } from 'react-router';
import Navbar from './navbar';
import Footer from './footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container py-6 md:py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
