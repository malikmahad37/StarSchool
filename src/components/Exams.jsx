import React, { useState, useEffect } from 'react';
import { getExams, saveExams, getStudents, getSettings } from '../services/storage';

function Exams() {
    const [examsData, setExamsData] = useState([]);
    const [students, setStudents] = useState([]);
    const [classes, setClasses] = useState([]);
    const [subjectsList, setSubjectsList] = useState([]);

    const [selectedClass, setSelectedClass] = useState('');
    const [selectedTerm, setSelectedTerm] = useState('First Term');
    const [selectedSubject, setSelectedSubject] = useState('');

    // For inputting marks
    const [marksMap, setMarksMap] = useState({});

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const exams = await getExams();
        const studs = await getStudents();
        setExamsData(exams);
        setStudents(studs);

        const settings = await getSettings();
        setClasses(settings.classes || []);
        setSubjectsList(settings.subjects || []);

        if (settings.classes && settings.classes.length > 0) setSelectedClass(settings.classes[0]);
        if (settings.subjects && settings.subjects.length > 0) setSelectedSubject(settings.subjects[0]);
    };

    // Whenever class, term, or subject changes, load existing marks for that combo
    useEffect(() => {
        if (!selectedClass) return;

        const record = examsData.find(
            e => e.class === selectedClass && e.term === selectedTerm && e.subject === selectedSubject
        );

        if (record) {
            setMarksMap(record.marks);
        } else {
            setMarksMap({});
        }
    }, [selectedClass, selectedTerm, selectedSubject, examsData]);

    const handleMarkChange = (studentId, value) => {
        setMarksMap(prev => ({
            ...prev,
            [studentId]: value
        }));
    };

    const handleSaveMarks = async () => {
        const index = examsData.findIndex(
            e => e.class === selectedClass && e.term === selectedTerm && e.subject === selectedSubject
        );

        const newRecord = {
            id: Date.now().toString(),
            class: selectedClass,
            term: selectedTerm,
            subject: selectedSubject,
            marks: marksMap
        };

        let updated;
        if (index > -1) {
            updated = [...examsData];
            updated[index] = newRecord;
        } else {
            updated = [...examsData, newRecord];
        }

        setExamsData(updated);
        await saveExams(updated);
        alert('Marks saved successfully!');
    };

    const classStudents = students.filter(s => s.studentClass === selectedClass);
    const terms = ['First Term', 'Mid Term', 'Final Term'];

    return (
        <div>
            <h2>Examination & Marks Entry</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Enter and manage student grades by term and subject.
            </p>

            <div className="flex-gap" style={{ background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                    <label>Select Class</label>
                    <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} style={{ marginBottom: 0 }}>
                        {classes.length === 0 && <option value="">No classes available</option>}
                        {classes.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                    <label>Select Term</label>
                    <select value={selectedTerm} onChange={e => setSelectedTerm(e.target.value)} style={{ marginBottom: 0 }}>
                        {terms.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>
                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                    <label>Select Subject</label>
                    <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} style={{ marginBottom: 0 }}>
                        {subjectsList.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            {selectedClass ? (
                classStudents.length > 0 ? (
                    <div className="table-container" style={{ overflowX: 'auto', maxHeight: '60vh' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Roll/ID</th>
                                    <th>Student Name</th>
                                    <th>Marks Obtained (out of 100)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {classStudents.map(student => (
                                    <tr key={student.id}>
                                        <td>{student.id.slice(-4)}</td>
                                        <td>{student.name}</td>
                                        <td style={{ width: '200px' }}>
                                            <input
                                                type="number"
                                                max="100"
                                                min="0"
                                                placeholder="0 - 100"
                                                value={marksMap[student.id] || ''}
                                                onChange={e => handleMarkChange(student.id, e.target.value)}
                                                style={{ marginBottom: 0, padding: '0.6rem' }}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div style={{ padding: '20px', textAlign: 'right', borderTop: '1px solid var(--glass-border)' }}>
                            <button className="btn-blue" onClick={handleSaveMarks}>Save Marks</button>
                        </div>
                    </div>
                ) : (
                    <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No students found in this class.</p>
                )
            ) : (
                <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Please select a class to enter marks.</p>
            )}

        </div>
    );
}

export default Exams;
