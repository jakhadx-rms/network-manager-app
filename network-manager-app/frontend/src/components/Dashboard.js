import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import ContactList from './ContactList';
import TaskBoard from './TaskBoard';

export default function Dashboard() {
  return (
    <div className="dashboard-shell">
      <Navbar />
      <div className="dashboard-content">
        <Routes>
          <Route index element={<Navigate to="contacts" replace />} />
          <Route path="contacts" element={<ContactList />} />
          <Route path="tasks" element={<TaskBoard />} />
        </Routes>
      </div>
    </div>
  );
}
