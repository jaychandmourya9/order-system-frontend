import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { useAppSelector } from './store';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ProtectedRoute } from './router/ProtectedRoute';
import { AdminOnly } from './components/AdminOnly';
import { ProductListPage } from './pages/ProductListPage';
import { ProductFormPage } from './pages/ProductFormPage';

function App() {
  const { user } = useAppSelector((state) => state.auth);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              {user?.role === 'admin' ? <AdminDashboardPage /> : <DashboardPage />}
            </ProtectedRoute>
          }
        />
        {/* Product Management Routes (admin only) */}
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute>
              <AdminOnly><ProductListPage /></AdminOnly>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products/create"
          element={
            <ProtectedRoute>
              <AdminOnly><ProductFormPage /></AdminOnly>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products/edit/:id"
          element={
            <ProtectedRoute>
              <AdminOnly><ProductFormPage /></AdminOnly>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'bg-slate-900 text-slate-200 border border-slate-800 rounded-xl',
          duration: 3000,
          style: {
            background: '#0f172a',
            color: '#e2e8f0',
            border: '1px solid #1e293b',
          },
        }}
      />
    </BrowserRouter>
  );
}

export default App;
