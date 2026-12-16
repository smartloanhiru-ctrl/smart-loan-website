import React from 'react';
import { useSite } from '../../context/SiteContext';
import { AdminDashboard } from './AdminDashboard';
import { AdminLogin } from './AdminLogin';

export const AdminPortal: React.FC = () => {
  const { currentAdmin } = useSite();
  return currentAdmin ? <AdminDashboard /> : <AdminLogin />;
};
