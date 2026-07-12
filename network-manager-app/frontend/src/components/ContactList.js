import React, { useEffect, useState } from 'react';
import * as api from '../api/api';

const EMPTY_FORM = { name: '', phoneNumber: '', domainField: '', helpingPossibility: 'MEDIUM' };

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const loadContacts = async () => {
    setLoading(true);
    try {
      const res = await api.getContacts();
      setContacts(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load contacts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.updateContact(editingId, form);
      } else {
        await api.createContact(form);
      }
      resetForm();
      loadContacts();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save contact.');
    }
  };

  const handleEdit = (contact) => {
    setForm({
      name: contact.name,
      phoneNumber: contact.phoneNumber,
      domainField: contact.domainField || '',
      helpingPossibility: contact.helpingPossibility,
    });
    setEditingId(contact.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact?')) return;
    try {
      await api.deleteContact(id);
      loadContacts();
    } catch (err) {
      setError('Could not delete contact.');
    }
  };

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.phoneNumber.toLowerCase().includes(q) ||
      (c.domainField || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      <h2>My Network</h2>
      {error && <div className="alert-error">{error}</div>}

      <form className="inline-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="phoneNumber"
          placeholder="Phone Number"
          value={form.phoneNumber}
          onChange={handleChange}
          required
        />
        <input
          name="domainField"
          placeholder="Domain / Field"
          value={form.domainField}
          onChange={handleChange}
        />
        <select name="helpingPossibility" value={form.helpingPossibility} onChange={handleChange}>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <button type="submit">{editingId ? 'Update' : 'Add'} Contact</button>
        {editingId && (
          <button type="button" className="btn-secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <input
        className="search-box"
        placeholder="Search by name, phone or domain..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone Number</th>
              <th>Domain / Field</th>
              <th>Helping Possibility</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-row">
                  No contacts yet. Add your first network contact above.
                </td>
              </tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.phoneNumber}</td>
                <td>{c.domainField || '-'}</td>
                <td>
                  <span className={`badge badge-${c.helpingPossibility.toLowerCase()}`}>
                    {c.helpingPossibility}
                  </span>
                </td>
                <td>
                  <button className="btn-link" onClick={() => handleEdit(c)}>Edit</button>
                  <button className="btn-link btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
