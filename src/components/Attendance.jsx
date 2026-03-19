import React, { useState, useEffect } from 'react';
import { getStudents, getAttendance, saveAttendance, getSettings } from '../services/storage';

function Attendance() {
    const [students, setStudents] = useState([]);
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [masterClasses, setMasterClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [currentDayAttendance, setCurrentDayAttendance] = useState({});

    // Fetch initial data
    useEffect(() => {
        const loadInitialData = async () => {
            const studs = await getStudents();
            const att = await getAttendance();
            setStudents(studs);
            setAttendanceRecords(att);

            const settings = await getSettings();
            const classes = settings.classes || [];
            setMasterClasses(classes);

            // Auto-select first class if available
            if (classes.length > 0) {
                setSelectedClass(classes[0]);
            }
        };
        loadInitialData();
    }, []);

    // When class or date changes, load that day's attendance for the class into state
    useEffect(() => {
        if (!selectedClass || !selectedDate) return;

        // Find if a record exists for this date and class
        const existingRecord = attendanceRecords.find(
            r => r.date === selectedDate && r.class === selectedClass
        );

        if (existingRecord) {
            setCurrentDayAttendance(existingRecord.statusMap);
        } else {
            // Default everyone to present
            const classStudents = students.filter(s => s.studentClass === selectedClass);
            const defaultMap = {};
            classStudents.forEach(s => {
                defaultMap[s.id] = 'Present';
            });
            setCurrentDayAttendance(defaultMap);
        }
    }, [selectedClass, selectedDate, students, attendanceRecords]);

    const handleStatusChange = (studentId, status) => {
        setCurrentDayAttendance(prev => ({
            ...prev,
            [studentId]: status
        }));
    };

    const handleSaveAttendance = async () => {
        // Find existing index
        const index = attendanceRecords.findIndex(
            r => r.date === selectedDate && r.class === selectedClass
        );

        const newRecord = {
            date: selectedDate,
            class: selectedClass,
            statusMap: currentDayAttendance,
            timestamp: new Date().toISOString()
        };

        let updatedRecords;
        if (index > -1) {
            // Update existing
            updatedRecords = [...attendanceRecords];
            updatedRecords[index] = newRecord;
        } else {
            // Add new
            updatedRecords = [...attendanceRecords, newRecord];
        }

        setAttendanceRecords(updatedRecords);
        await saveAttendance(updatedRecords);
        alert('Attendance saved successfully!');
    };

    const classStudents = students.filter(s => s.studentClass === selectedClass);

    return (
        <div>
            <h2>Daily Attendance Tracker</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Mark and manage student attendance by class and date.
            </p>

            <div className="flex-gap" style={{ background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)', marginBottom: '2rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Select Date</label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                        style={{ marginBottom: 0 }}
                    />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Select Class</label>
                    <select
                        value={selectedClass}
                        onChange={e => setSelectedClass(e.target.value)}
                        style={{ marginBottom: 0 }}
                    >
                        {masterClasses.length === 0 && <option value="">No classes available</option>}
                        {masterClasses.map(c => <option key={c} value={c}>{c}</option>)}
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
                                    <th>Status (P/A/L)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {classStudents.map(student => (
                                    <tr key={student.id}>
                                        <td>{student.id.slice(-4)}</td>
                                        <td>{student.name}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', color: currentDayAttendance[student.id] === 'Present' ? 'var(--primary-green)' : 'inherit' }}>
                                                    <input
                                                        type="radio"
                                                        name={`status-${student.id}`}
                                                        checked={currentDayAttendance[student.id] === 'Present'}
                                                        onChange={() => handleStatusChange(student.id, 'Present')}
                                                        style={{ width: 'auto', margin: 0 }}
                                                    /> Present
                                                </label>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', color: currentDayAttendance[student.id] === 'Absent' ? 'var(--danger)' : 'inherit' }}>
                                                    <input
                                                        type="radio"
                                                        name={`status-${student.id}`}
                                                        checked={currentDayAttendance[student.id] === 'Absent'}
                                                        onChange={() => handleStatusChange(student.id, 'Absent')}
                                                        style={{ width: 'auto', margin: 0 }}
                                                    /> Absent
                                                </label>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', color: currentDayAttendance[student.id] === 'Leave' ? 'var(--primary-blue)' : 'inherit' }}>
                                                    <input
                                                        type="radio"
                                                        name={`status-${student.id}`}
                                                        checked={currentDayAttendance[student.id] === 'Leave'}
                                                        onChange={() => handleStatusChange(student.id, 'Leave')}
                                                        style={{ width: 'auto', margin: 0 }}
                                                    /> Leave
                                                </label>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div style={{ padding: '20px', textAlign: 'right', borderTop: '1px solid var(--glass-border)' }}>
                            <button className="btn-blue" onClick={handleSaveAttendance}>Save Attendance</button>
                        </div>
                    </div>
                ) : (
                    <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No students found in this class.</p>
                )
            ) : (
                <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Please select a class to mark attendance.</p>
            )}

        </div>
    );
}

export default Attendance;
