import React, { useState } from 'react';

const PAGE_SIZES = [5, 10, 20];

export default function StudentTable({ students, onEdit, onDelete, searchQuery }) {
  const [page,     setPage]     = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortKey,  setSortKey]  = useState('name');
  const [sortDir,  setSortDir]  = useState('asc');

  const sorted = [...students].sort((a, b) => {
    const valA = typeof a[sortKey] === 'string' ? a[sortKey].toLowerCase() : a[sortKey];
    const valB = typeof b[sortKey] === 'string' ? b[sortKey].toLowerCase() : b[sortKey];
    if (valA < valB) return sortDir === 'asc' ? -1 : 1;
    if (valA > valB) return sortDir === 'asc' ?  1 : -1;
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage   = Math.min(page, totalPages);
  const pageData   = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
    setPage(1);
  };

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <span className="sort-icon sort-inactive">↕</span>;
    return <span className="sort-icon sort-active">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <p className="empty-title">
          {searchQuery ? `No students match "${searchQuery}"` : 'No students yet'}
        </p>
        <p className="empty-subtitle">
          {searchQuery ? 'Try a different search term.' : 'Click "Add Student" to get started.'}
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <div className="table-scroll">
        <table className="students-table">
          <thead>
            <tr>
              <th className="th-index">#</th>
              <th className="th-sortable" onClick={() => handleSort('name')}>
                Name <SortIcon col="name" />
              </th>
              <th className="th-sortable" onClick={() => handleSort('email')}>
                Email <SortIcon col="email" />
              </th>
              <th className="th-sortable th-center" onClick={() => handleSort('age')}>
                Age <SortIcon col="age" />
              </th>
              <th className="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((student, idx) => (
              <tr key={student.id} className="table-row">
                <td className="td-index">{(safePage - 1) * pageSize + idx + 1}</td>
                <td className="td-name">
                  <div className="student-avatar">
                    <span className="avatar-letter">
                      {student.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="student-name">{student.name}</span>
                </td>
                <td className="td-email">
                  <a href={`mailto:${student.email}`} className="email-link">{student.email}</a>
                </td>
                <td className="td-age">{student.age}</td>
                <td className="td-actions">
                  <button
                    className="btn btn-edit"
                    onClick={() => onEdit(student)}
                    aria-label={`Edit ${student.name}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    Edit
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => onDelete(student)}
                    aria-label={`Delete ${student.name}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      <path d="M10 11v6"/><path d="M14 11v6"/>
                      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                    </svg>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination-bar">
        <div className="pagination-info">
          Showing {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, sorted.length)} of{' '}
          <strong>{sorted.length}</strong> students
        </div>

        <div className="pagination-controls">
          <label className="page-size-label">
            Rows:
            <select
              className="page-size-select"
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
            >
              {PAGE_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>

          <div className="page-btns">
            <button className="page-btn" onClick={() => setPage(1)}         disabled={safePage === 1}>«</button>
            <button className="page-btn" onClick={() => setPage((p) => p - 1)} disabled={safePage === 1}>‹</button>
            <span className="page-current">{safePage} / {totalPages}</span>
            <button className="page-btn" onClick={() => setPage((p) => p + 1)} disabled={safePage === totalPages}>›</button>
            <button className="page-btn" onClick={() => setPage(totalPages)} disabled={safePage === totalPages}>»</button>
          </div>
        </div>
      </div>
    </div>
  );
}
