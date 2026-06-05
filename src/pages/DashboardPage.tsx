import React from 'react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../store';
import { logout } from '../store/authSlice';

export const DashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully!', {
      id: 'logout-success',
      duration: 3000,
    });
  };

  // Dummy analytics metrics
  const stats = [
    { name: 'Total Orders', value: '1,482', change: '+12.5%', isPositive: true },
    { name: 'Pending Approvals', value: '45', change: '-4.3%', isPositive: false },
    { name: 'Monthly Revenue', value: '$24,500', change: '+28.4%', isPositive: true },
    { name: 'Active Dispatches', value: '18', change: '+2.1%', isPositive: true },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Navigation */}
      <nav className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-purple-500/20">
                  Ω
                </div>
                <span className="font-extrabold text-xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  OrderHub
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-200">{user?.name || 'Welcome User'}</span>
                <span className="text-xs text-slate-500">{user?.email}</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 font-semibold shadow-inner">
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 transition duration-150 flex items-center gap-1.5"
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
          <h1 className="text-3xl font-extrabold text-white tracking-tight">System Dashboard</h1>
          <p className="mt-2 text-sm text-slate-400">
            Hello, <span className="font-semibold text-purple-400">{user?.name}</span>. Here is your order management summary.
          </p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {stats.map((item) => (
            <div
              key={item.name}
              className="bg-slate-900/40 backdrop-blur border border-slate-900 rounded-xl p-6 transition-all duration-300 hover:border-slate-800"
            >
              <p className="text-sm font-medium text-slate-400 truncate">{item.name}</p>
              <div className="mt-2 flex items-baseline justify-between">
                <p className="text-3xl font-semibold text-white tracking-tight">{item.value}</p>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.isPositive
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-rose-500/10 text-rose-400'
                  }`}
                >
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Section Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main List */}
          <div className="bg-slate-900/40 backdrop-blur border border-slate-900 rounded-xl p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-white mb-4">Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-800">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Order ID</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Customer</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {[
                    { id: '#ORD-9831', customer: 'Alice Vance', total: '$340.50', status: 'Delivered', statusColor: 'bg-emerald-500/10 text-emerald-400' },
                    { id: '#ORD-9830', customer: 'Bob Marley', total: '$1,200.00', status: 'Pending', statusColor: 'bg-amber-500/10 text-amber-400' },
                    { id: '#ORD-9829', customer: 'Charlie Chaplin', total: '$89.90', status: 'Shipped', statusColor: 'bg-sky-500/10 text-sky-400' },
                    { id: '#ORD-9828', customer: 'Diana Prince', total: '$450.00', status: 'Delivered', statusColor: 'bg-emerald-500/10 text-emerald-400' },
                  ].map((order) => (
                    <tr key={order.id} className="hover:bg-slate-900/20 transition-colors">
                      <td className="px-3 py-4 whitespace-nowrap text-sm font-semibold text-purple-400">{order.id}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-slate-300">{order.customer}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-slate-200">{order.total}</td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${order.statusColor}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-900/40 backdrop-blur border border-slate-900 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg transition text-sm flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Create New Order
              </button>
              <button className="w-full py-2.5 px-4 bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-300 font-medium rounded-lg transition text-sm flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                Generate Monthly Report
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
