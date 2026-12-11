import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';

const MainLayout = () => {
  return (
    <div className="h-full flex flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-100/70">
      <Navbar />
      <div className="flex-1 min-h-0 overflow-hidden">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
