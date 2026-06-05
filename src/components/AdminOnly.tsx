import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store';

/**
 * Wrapper component that renders children only for admin users.
 * Non‑admin users are redirected to the home page.
 */
export const AdminOnly: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAppSelector((state) => state.auth);
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};
