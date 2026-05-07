import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Clock, AlertCircle, ListTodo } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get('/api/tasks/dashboard');
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div>Loading...</div>;

  const stats = [
    { label: 'Total Tasks', value: data?.total || 0, icon: <ListTodo size={24} color="#3b82f6" /> },
    { label: 'To Do', value: data?.todo || 0, icon: <Clock size={24} color="#94a3b8" /> },
    { label: 'In Progress', value: data?.inProgress || 0, icon: <Clock size={24} color="#3b82f6" /> },
    { label: 'Completed', value: data?.done || 0, icon: <CheckCircle size={24} color="#22c55e" /> },
    { label: 'Overdue', value: data?.overdue || 0, icon: <AlertCircle size={24} color="#ef4444" /> }
  ];

  return (
    <div className="fade-in">
      <h1 className="h1">Dashboard</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>Welcome back, {user?.name}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-color)', borderRadius: '12px' }}>
              {stat.icon}
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>{stat.label}</p>
              <h2 className="h2" style={{ margin: 0 }}>{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <h2 className="h2">Recent Tasks</h2>
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        {data?.recentTasks?.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No tasks found</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Title</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Project</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Status</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem' }}>Due Date</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentTasks?.map(task => (
                <tr key={task._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem' }}>{task.title}</td>
                  <td style={{ padding: '1rem' }}>{task.project?.name}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${task.status.toLowerCase()}`}>{task.status.replace('_', ' ')}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
