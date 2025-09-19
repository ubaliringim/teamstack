import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header, Footer } from './';
import FloatingContactButton from '../ui/FloatingContactButton';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  );
};

export default Layout;