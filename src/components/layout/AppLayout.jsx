import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { fetchBooks } from '../../store/slices/booksSlice';
import { fetchAuthors } from '../../store/slices/authorsSlice';
import { fetchMembers } from '../../store/slices/membersSlice';
import { fetchLoans } from '../../store/slices/loansSlice';

export default function AppLayout() {
  const dispatch = useDispatch();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchAuthors());
    dispatch(fetchMembers());
    dispatch(fetchLoans());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header sidebarOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      <main
        className="transition-all duration-300 pt-16 min-h-screen"
        style={{ marginLeft: sidebarOpen ? '256px' : '0px' }}
      >
        <div className="p-4 lg:p-6 max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}