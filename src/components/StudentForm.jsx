import React, { useState, useEffect } from 'react';
import { validateStudent } from '../utils/validation';

const EMPTY_FORM = { name: '', email: '', age: '' };

export default function StudentForm({ isOpen, student, onSave, onClose }) {
  const [form,   setForm]   = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(student);

  useEffect(() => {
    if (student) {
      setForm({ name: student.name, email: student.email, age: String(student.age) });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [student, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateStudent(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    onSave({ name: form.name.trim(), email: form.email.trim(), age: Number(form.age) });
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box form-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <div className="modal-icon">
              {isEditing
                ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              }
            </div>
            <h2 className="modal-title">{isEditing ? 'Edit Student' : 'Add New Student'}</h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name <span className="required">*</span></label>
              <input
                id="name" name="name" type="text"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                placeholder="e.g. Alice Johnson"
                value={form.name}
                onChange={handleChange}
                autoFocus
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address <span className="required">*</span></label>
              <input
                id="email" name="email" type="email"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                placeholder="e.g. alice@university.edu"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-group form-group-half">
              <label className="form-label" htmlFor="age">Age <span className="required">*</span></label>
              <input
                id="age" name="age" type="number"
                className={`form-input ${errors.age ? 'input-error' : ''}`}
                placeholder="e.g. 21"
                value={form.age}
                onChange={handleChange}
                min="1" max="120"
              />
              {errors.age && <p className="field-error">{errors.age}</p>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
