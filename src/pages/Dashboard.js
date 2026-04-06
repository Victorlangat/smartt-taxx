import React, { useState, useEffect } from 'react';
import RecentCalculations from '../components/dashboard/RecentCalculations';
import QuickActions from '../components/dashboard/QuickActions';
import './Dashboard.css';
// Import common components if needed
// import Card from '../components/common/Card';
// import Button from '../components/common/Button';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalCalculations: 0,
    pendingCRSP: 0,
    vehicles: 0,
    reports: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data fetch - replace with real API calls
    const fetchStats = async () => {
      // Example API call
      // const response = await fetch('/api/stats');
      // const data = await response.json();
      setTimeout(() => {
        setStats({
          totalCalculations: 12,
          pendingCRSP: 3,
          vehicles: 45,
          reports: 8
        });
        setLoading(false);
      }, 1000);
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Welcome back, {user?.name || 'User'}! Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.name || 'User'}!</p>
      </div>

      <div className="dashboard-stats grid grid-cols-4 gap-4 mb-6">
        <div className="stat-card">
          <h3>Total Calculations</h3>
          <span className="stat-number">{stats.totalCalculations}</span>
        </div>
        <div className="stat-card">
          <h3>Pending CRSP</h3>
          <span className="stat-number pending">{stats.pendingCRSP}</span>
        </div>
        <div className="stat-card">
          <h3>Vehicles</h3>
          <span className="stat-number">{stats.vehicles}</span>
        </div>
        <div className="stat-card">
          <h3>Reports</h3>
          <span className="stat-number">{stats.reports}</span>
        </div>
      </div>

      <div className="dashboard-main">
        <QuickActions />
        <RecentCalculations />
      </div>
    </div>
  );
};

export default Dashboard;

