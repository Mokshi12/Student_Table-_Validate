import React, { useState, useEffect, useCallback } from 'react';
import initialStudents from './data/students.json';
import StudentTable    from './components/StudentTable';
import StudentForm     from './components/StudentForm';
import ConfirmDialog   from './components/ConfirmDialog';
import LoadingSpinner  from './components/LoadingSpinner';
import { exportToExcel } from './utils/exportExcel';

const LS_KEY = 'students_app_data';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveToStorage(data) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch {}
}

function generateId(list) {
  return list.length > 0 ? Math.max(...list.map((s) => s.id)) + 1 : 1;
}

const delay = (ms = 1200) => new Promise((res) => setTimeout(res, ms));

export default function App() {
  const [students,   setStudents]   = useState(() => loadFromStorage() ?? initialStudents);
  const [search,     setSearch]     = useState('');
  const [loading,    setLoading]    = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [toast,      setToast]      = useState(null);

  const [formOpen,       setFormOpen]       = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [confirmOpen,    setConfirmOpen]    = useState(false);
  const [deletingStudent, setDeletingStudent] = useState(null);

  useEffect(() => { saveToStorage(students); }, [students]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      String(s.age).includes(q)
    );
  });

  const handleOpenAdd = () => { setEditingStudent(null); setFormOpen(true); };
  const handleOpenEdit = (student) => { setEditingStudent(student); setFormOpen(true); };

  const handleSave = useCallback(async (formData) => {
    setFormOpen(false);
    const isEdit = Boolean(editingStudent);
    setLoadingMsg(isEdit ? 'Saving changes…' : 'Adding student…');
    setLoading(true);
    await delay();

    setStudents((prev) => {
      if (isEdit) {
        return prev.map((s) => s.id === editingStudent.id ? { ...s, ...formData } : s);
      }
      return [...prev, { id: generateId(prev), ...formData }];
    });

    setLoading(false);
    setToast({ message: isEdit ? 'Student updated successfully!' : 'Student added!', type: 'success' });
  }, [editingStudent]);

  const handleDeleteRequest = (student) => { setDeletingStudent(student); setConfirmOpen(true); };

  const handleDeleteConfirm = useCallback(async () => {
    setConfirmOpen(false);
    setLoadingMsg('Deleting student…');
    setLoading(true);
    await delay();
    setStudents((prev) => prev.filter((s) => s.id !== deletingStudent.id));
    setLoading(false);
    setToast({ message: `${deletingStudent.name} has been deleted.`, type: 'error' });
    setDeletingStudent(null);
  }, [deletingStudent]);

  const handleExportAll      = () => exportToExcel(students,  'all_students');
  const handleExportFiltered = () => exportToExcel(filtered,  'filtered_students');

  const avgAge = students.length
    ? (students.reduce((sum, s) => sum + s.age, 0) / students.length).toFixed(1)
    : '—';

  return (
    <div className="app">
      {loading && <LoadingSpinner message={loadingMsg} />}

      {toast && (
        <div className={`toast toast-${toast.type}`} role="alert">
          <span className="toast-icon">{toast.type === 'success' ? '✓' : '✕'}</span>
          {toast.message}
        </div>
      )}

      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="brand-logo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div>
              <h1 className="brand-title">Student Base</h1>
              <p className="brand-sub">Student Records Management</p>
            </div>
          </div>
          <button className="btn btn-primary btn-add" onClick={handleOpenAdd}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Student
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-label">Total Students</p>
            <p className="stat-value">{students.length}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Average Age</p>
            <p className="stat-value">{avgAge}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Search Results</p>
            <p className="stat-value">{filtered.length}</p>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-wrapper">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="search"
              className="search-input"
              placeholder="Search by name, email, or age…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')} aria-label="Clear search">✕</button>
            )}
          </div>

          <div className="export-group">
            <button className="btn btn-export" onClick={handleExportAll} title="Export all students">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Export All
            </button>
            {search && (
              <button className="btn btn-export btn-export-filtered" onClick={handleExportFiltered} title="Export filtered results">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                </svg>
                Export Filtered
              </button>
            )}
          </div>
        </div>

        <div className="table-card">
          <StudentTable
            students={filtered}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteRequest}
            searchQuery={search}
          />
        </div>
      </main>

      <StudentForm
        isOpen={formOpen}
        student={editingStudent}
        onSave={handleSave}
        onClose={() => setFormOpen(false)}
      />
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Student"
        message={`Are you sure you want to delete "${deletingStudent?.name}"? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => { setConfirmOpen(false); setDeletingStudent(null); }}
      />
    </div>
  );
}
