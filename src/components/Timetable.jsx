import React, { useState, useEffect } from 'react';
import { getTimetable, saveTimetable, getStudents, getSettings } from '../services/storage';

function Timetable() {
    const [timetableData, setTimetableData] = useState([]);
    const [classes, setClasses] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [selectedClass, setSelectedClass] = useState('');

    // Form state
    const [day, setDay] = useState('Monday');
    const [subject, setSubject] = useState('');
    const [timeField, setTimeField] = useState('');
    const [teacherName, setTeacherName] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getTimetable();
        const studs = await getStudents();
        setTimetableData(data);

        const settings = await getSettings();
        setClasses(settings.classes || []);
        setSubjects(settings.subjects || []);
        if (settings.classes && settings.classes.length > 0) setSelectedClass(settings.classes[0]);
    };

    const handleAddRoutine = async (e) => {
        e.preventDefault();
        const newEntry = { id: Date.now().toString(), class: selectedClass, day, subject, timeField, teacherName };
        const updated = [...timetableData, newEntry];
        setTimetableData(updated);
        await saveTimetable(updated);
        setSubject(''); setTimeField(''); setTeacherName('');
    };

    const handleDeleteRoutine = async (id) => {
        const updated = timetableData.filter(t => t.id !== id);
        setTimetableData(updated);
        await saveTimetable(updated);
    };

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentClassRoutine = timetableData.filter(t => t.class === selectedClass);

    return (
        <div>
            <h2>Class Timetable Management</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Manage daily routines and subjects for each class.
            </p>

            <div className="flex-gap" style={{ marginBottom: '2rem' }}>
                <div className="form-group" style={{ flex: 1, maxWidth: '300px' }}>
                    <label>Select Class view</label>
                    <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
                        {classes.length === 0 && <option value="">No classes available</option>}
                        {classes.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            {selectedClass && (
                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>

                    {/* Add Routine Form */}
                    <div style={{ flex: '1 1 300px', background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                        <h3>Add New Period</h3>
                        <form onSubmit={handleAddRoutine} style={{ marginTop: '1rem' }}>
                            <div className="form-group">
                                <label>Day</label>
                                <select required value={day} onChange={e => setDay(e.target.value)}>
                                    {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <select required value={subject} onChange={e => setSubject(e.target.value)}>
                                    <option value="">Select Subject</option>
                                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Time Duration</label>
                                <input type="text" required value={timeField} onChange={e => setTimeField(e.target.value)} placeholder="09:00 AM - 09:45 AM" />
                            </div>
                            <div className="form-group">
                                <label>Teacher Name</label>
                                <input type="text" required value={teacherName} onChange={e => setTeacherName(e.target.value)} />
                            </div>
                            <button type="submit" className="btn-blue" style={{ width: '100%', marginTop: '1rem' }}>Add to Timetable</button>
                        </form>
                    </div>

                    {/* Timeline View */}
                    <div style={{ flex: '2 1 500px' }}>
                        {daysOfWeek.map(d => {
                            const dayRoutines = currentClassRoutine.filter(r => r.day === d).sort((a, b) => a.timeField.localeCompare(b.timeField));
                            if (dayRoutines.length === 0) return null;

                            return (
                                <div key={d} style={{ marginBottom: '2rem' }}>
                                    <h3 style={{ borderBottom: '2px solid var(--primary-blue)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--primary-blue)' }}>{d}</h3>
                                    <div className="table-container" style={{ marginTop: 0 }}>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Time</th>
                                                    <th>Subject</th>
                                                    <th>Teacher</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {dayRoutines.map(routine => (
                                                    <tr key={routine.id}>
                                                        <td style={{ fontWeight: 'bold' }}>{routine.timeField}</td>
                                                        <td>{routine.subject}</td>
                                                        <td>{routine.teacherName}</td>
                                                        <td>
                                                            <button className="btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleDeleteRoutine(routine.id)}>Remove</button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            );
                        })}

                        {currentClassRoutine.length === 0 && (
                            <div style={{ padding: '3rem', textAlign: 'center', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px dashed var(--glass-border)' }}>
                                <p style={{ color: 'var(--text-muted)' }}>No timetable periods added for {selectedClass} yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Timetable;
