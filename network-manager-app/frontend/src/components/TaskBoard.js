import React, { useEffect, useState } from 'react';
import * as api from '../api/api';

const CATEGORIES = [
  { key: 'DAILY_TASK', label: 'Daily Task' },
  { key: 'VISION_PATH', label: 'Vision Path' },
  { key: 'GROWTH_PROJECT', label: 'Growth Project' },
  { key: 'PRODUCT_IMPROVEMENT', label: 'Product Improvement' },
];

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'DAILY_TASK',
  status: 'PENDING',
  dueDate: '',
};

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await api.getTasks();
      setTasks(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, dueDate: form.dueDate || null };
      if (editingId) {
        await api.updateTask(editingId, payload);
      } else {
        await api.createTask(payload);
      }
      resetForm();
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save task.');
    }
  };

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description || '',
      category: task.category,
      status: task.status,
      dueDate: task.dueDate || '',
    });
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.deleteTask(id);
      loadTasks();
    } catch (err) {
      setError('Could not delete task.');
    }
  };

  const quickStatusChange = async (task, status) => {
    try {
      await api.updateTask(task.id, { ...task, status });
      loadTasks();
    } catch (err) {
      setError('Could not update status.');
    }
  };

  const filteredTasks =
    activeCategory === 'ALL' ? tasks : tasks.filter((t) => t.category === activeCategory);

  return (
    <div className="page">
      <h2>Daily Tasks, Vision Path, Growth Projects &amp; Product Improvements</h2>
      {error && <div className="alert-error">{error}</div>}

      <form className="inline-form" onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>{c.label}</option>
          ))}
        </select>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        <button type="submit">{editingId ? 'Update' : 'Add'} Item</button>
        {editingId && (
          <button type="button" className="btn-secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <div className="tabs">
        <button
          className={activeCategory === 'ALL' ? 'tab active' : 'tab'}
          onClick={() => setActiveCategory('ALL')}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            className={activeCategory === c.key ? 'tab active' : 'tab'}
            onClick={() => setActiveCategory(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="task-grid">
          {filteredTasks.length === 0 && <p className="empty-row">No items in this category yet.</p>}
          {filteredTasks.map((t) => (
            <div className={`task-card status-${t.status.toLowerCase()}`} key={t.id}>
              <div className="task-card-header">
                <span className="task-category">
                  {CATEGORIES.find((c) => c.key === t.category)?.label}
                </span>
                <span className={`badge status-badge-${t.status.toLowerCase()}`}>
                  {t.status.replace('_', ' ')}
                </span>
              </div>
              <h3>{t.title}</h3>
              {t.description && <p>{t.description}</p>}
              {t.dueDate && <p className="due-date">Due: {t.dueDate}</p>}
              <div className="task-card-actions">
                <select
                  value={t.status}
                  onChange={(e) => quickStatusChange(t, e.target.value)}
                >
                  <option value="PENDING">Pending</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
                <button className="btn-link" onClick={() => handleEdit(t)}>Edit</button>
                <button className="btn-link btn-danger" onClick={() => handleDelete(t.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
