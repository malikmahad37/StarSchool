import React, { useState, useEffect } from 'react';
import { getSettings, saveSettings } from '../services/storage';

function Settings() {
    const [classes, setClasses] = useState([]);
    const [subjects, setSubjects] = useState([]);

    const [newClass, setNewClass] = useState('');
    const [newSubject, setNewSubject] = useState('');

    useEffect(() => {
        const loadSettings = async () => {
            const data = await getSettings();
            setClasses(data.classes || []);
            setSubjects(data.subjects || []);
        };
        loadSettings();
    }, []);

    const handleAddClass = async (e) => {
        e.preventDefault();
        if (!newClass.trim()) return;
        if (classes.includes(newClass.trim())) {
            alert("Class already exists!");
            return;
        }

        const updatedClasses = [...classes, newClass.trim()];
        setClasses(updatedClasses);
        await saveSettings({ classes: updatedClasses, subjects });
        setNewClass('');
    };

    const handleDeleteClass = async (cls) => {
        if (!window.confirm(`Are you sure you want to delete the class "${cls}"?`)) return;
        const updatedClasses = classes.filter(c => c !== cls);
        setClasses(updatedClasses);
        await saveSettings({ classes: updatedClasses, subjects });
    };

    const handleAddSubject = async (e) => {
        e.preventDefault();
        if (!newSubject.trim()) return;
        if (subjects.includes(newSubject.trim())) {
            alert("Subject already exists!");
            return;
        }

        const updatedSubjects = [...subjects, newSubject.trim()];
        setSubjects(updatedSubjects);
        await saveSettings({ classes, subjects: updatedSubjects });
        setNewSubject('');
    };

    const handleDeleteSubject = async (sub) => {
        if (!window.confirm(`Are you sure you want to delete the subject "${sub}"?`)) return;
        const updatedSubjects = subjects.filter(s => s !== sub);
        setSubjects(updatedSubjects);
        await saveSettings({ classes, subjects: updatedSubjects });
    };

    return (
        <div>
            <h2>Settings & Configurations</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Manage Master Data: Add or remove global Classes and Subjects used throughout the system.
            </p>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>

                {/* Classes Manager */}
                <div style={{ flex: '1 1 300px', background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                    <h3>Manage Classes</h3>
                    <form onSubmit={handleAddClass} style={{ marginTop: '1rem', display: 'flex', gap: '10px' }}>
                        <input
                            type="text"
                            required
                            value={newClass}
                            onChange={e => setNewClass(e.target.value)}
                            placeholder="e.g. Class 1"
                            style={{ margin: 0, flex: 1 }}
                        />
                        <button type="submit" className="btn-green" style={{ padding: '0.8rem 1.5rem' }}>Add</button>
                    </form>

                    <div style={{ marginTop: '1.5rem' }}>
                        {classes.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No classes added yet.</p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {classes.map((cls, idx) => (
                                    <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid var(--glass-border)', alignItems: 'center' }}>
                                        <span style={{ fontWeight: '600' }}>{cls}</span>
                                        <button className="btn-danger" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }} onClick={() => handleDeleteClass(cls)}>Del</button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                {/* Subjects Manager */}
                <div style={{ flex: '1 1 300px', background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                    <h3>Manage Subjects</h3>
                    <form onSubmit={handleAddSubject} style={{ marginTop: '1rem', display: 'flex', gap: '10px' }}>
                        <input
                            type="text"
                            required
                            value={newSubject}
                            onChange={e => setNewSubject(e.target.value)}
                            placeholder="e.g. Mathematics"
                            style={{ margin: 0, flex: 1 }}
                        />
                        <button type="submit" className="btn-green" style={{ padding: '0.8rem 1.5rem' }}>Add</button>
                    </form>

                    <div style={{ marginTop: '1.5rem' }}>
                        {subjects.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No subjects added yet.</p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {subjects.map((sub, idx) => (
                                    <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid var(--glass-border)', alignItems: 'center' }}>
                                        <span style={{ fontWeight: '600' }}>{sub}</span>
                                        <button className="btn-danger" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }} onClick={() => handleDeleteSubject(sub)}>Del</button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Settings;
