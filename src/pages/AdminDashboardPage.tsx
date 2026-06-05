import React from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../store';
import { logout } from '../store/authSlice';

export const AdminDashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully!', { id: 'logout-success', duration: 3000 });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6">
      {/* Navigation */}
      <nav className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-purple-500/20">
                A
              </div>
              <span className="font-extrabold text-xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Admin Hub
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-200">{user?.name || 'Admin'}</span>
                <span className="text-xs text-slate-500">{user?.email}</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 font-semibold shadow-inner">
                {(user?.name || 'A').charAt(0).toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="px-3.5 cursor-pointer py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 transition duration-150 flex items-center gap-1.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Admin Dashboard</h1>
          <p className="mt-2 text-sm text-slate-400">Welcome, <span className="font-semibold text-purple-400">{user?.name}</span>. Manage the system below.</p>
        </header>

        {/* Product Card */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 mb-10">
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="group cursor-pointer text-left bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-slate-800 rounded-3xl p-6 shadow-xl shadow-slate-950/40 transition hover:-translate-y-0.5 hover:border-purple-500 hover:bg-slate-900/90"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Quick access</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Product Catalog</h3>
                <p className="mt-2 text-sm text-slate-400 max-w-xl">
                  Open the full product list to manage inventory, pricing, and stock levels.
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-300 transition group-hover:bg-purple-500/15">
                <span className="text-lg font-bold">🛒</span>
              </div>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-300">
              <span>Go to Products</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L20.25 11.25 13.5 18" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 11.25H20.25" />
              </svg>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
};
