import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Plus } from 'lucide-react';

const Tasks = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  
  // Form states
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [assignedTo, setAssignedTo] = useState('');

  const [showMemberForm, setShowMemberForm] = useState(false);
  const [memberId, setMemberId] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [projRes, tasksRes] = await Promise.all([
        axios.get(`/api/projects/${id}`),
        axios.get(`/api/tasks/project/${id}`)
      ]);
      setProject(projRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/tasks', {
        title, description, dueDate, project: id, assignedTo: assignedTo || null
      });
      setShowTaskForm(false);
      setTitle(''); setDescription(''); setDueDate(''); setAssignedTo('');
      fetchData();
    } catch (err) {
      alert('Error creating task');
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/projects/${id}/members`, { memberId });
      setShowMemberForm(false);
      setMemberId('');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding member');
    }
  };

  const updateStatus = async (taskId, status) => {
    try {
      await axios.patch(`/api/tasks/${taskId}`, { status });
      fetchData();
    } catch (err) {
      alert('Error updating status');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!project) return <div>Project not found</div>;

  return (
    <div className="fade-in">
      <Link to="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
        <ArrowLeft size={16} /> Back to Projects
      </Link>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 className="h1" style={{ margin: 0 }}>{project.name}</h1>
          <p className="text-muted">{project.description}</p>
        </div>
        {user?.role === 'ADMIN' && (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-outline" onClick={() => setShowMemberForm(!showMemberForm)}>Add Member ID</button>
            <button className="btn btn-primary" onClick={() => setShowTaskForm(!showTaskForm)}>
              <Plus size={18} style={{ marginRight: '0.5rem' }} /> New Task
            </button>
          </div>
        )}
      </div>

      {showMemberForm && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 className="h2" style={{ fontSize: '1.25rem' }}>Add Member</h2>
          <form onSubmit={handleAddMember} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
              <label className="form-label">User ID</label>
              <input type="text" className="form-input" value={memberId} onChange={e => setMemberId(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary">Add</button>
          </form>
        </div>
      )}

      {showTaskForm && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 className="h2" style={{ fontSize: '1.25rem' }}>Create Task</h2>
          <form onSubmit={handleCreateTask}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" value={description} onChange={e => setDescription(e.target.value)} rows="2" />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Due Date</label>
                <input type="date" className="form-input" value={dueDate} onChange={e => setDueDate(e.target.value)} />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Assign To (User ID)</label>
                <input type="text" className="form-input" value={assignedTo} onChange={e => setAssignedTo(e.target.value)} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn btn-primary">Save Task</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowTaskForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {['TODO', 'IN_PROGRESS', 'DONE'].map(status => (
          <div key={status} className="glass-panel" style={{ padding: '1.5rem', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}>
            <h3 className="h2" style={{ fontSize: '1rem', textTransform: 'capitalize', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              {status.replace('_', ' ')}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {tasks.filter(t => t.status === status).map(task => (
                <div key={task._id} className="glass-panel" style={{ padding: '1rem', background: 'var(--surface-color)' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{task.title}</h4>
                  <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>{task.description}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--primary-color)' }}>{task.assignedTo?.name || 'Unassigned'}</span>
                    <select 
                      className="form-input" 
                      style={{ width: 'auto', padding: '0.25rem', fontSize: '0.75rem' }}
                      value={task.status}
                      onChange={(e) => updateStatus(task._id, e.target.value)}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </div>
                </div>
              ))}
              {tasks.filter(t => t.status === status).length === 0 && (
                <p className="text-muted" style={{ fontSize: '0.875rem', textAlign: 'center', padding: '1rem 0' }}>No tasks</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
