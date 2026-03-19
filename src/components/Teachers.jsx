import React, { useState, useEffect } from 'react';
import { getTeachers, saveTeachers } from '../services/storage';

function Teachers() {
    const [teachers, setTeachersList] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showSalaryModal, setShowSalaryModal] = useState(false);
    const [selectedTeacherId, setSelectedTeacherId] = useState(null);

    // Add Teacher Form State
    const [name, setName] = useState('');
    const [subject, setSubject] = useState('');
    const [qualification, setQualification] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [totalSalary, setTotalSalary] = useState(0);

    // Salary Form State
    const [salaryAmount, setSalaryAmount] = useState('');
    const [salaryMonth, setSalaryMonth] = useState('');
    const [salaryDate, setSalaryDate] = useState('');

    useEffect(() => {
        loadTeachers();
    }, []);

    const loadTeachers = async () => {
        const data = await getTeachers();
        setTeachersList(data);
    };

    const handleAddTeacher = async (e) => {
        e.preventDefault();
        const newTeacher = {
            id: Date.now().toString(),
            name,
            subject,
            qualification,
            phone,
            email,
            totalSalary: Number(totalSalary),
            paid: 0,
            remaining: Number(totalSalary),
            lastPaymentDate: 'N/A',
            monthsPaid: []
        };
        const updated = [...teachers, newTeacher];
        setTeachersList(updated);
        await saveTeachers(updated);
        setShowAddModal(false);
        resetAddForm();
    };

    const resetAddForm = () => {
        setName(''); setSubject(''); setQualification(''); setPhone(''); setEmail(''); setTotalSalary(0);
    };

    const openSalaryModal = (id) => {
        setSelectedTeacherId(id);
        setShowSalaryModal(true);
    };

    const handlePaySalary = async (e) => {
        e.preventDefault();
        const amount = Number(salaryAmount);

        const updated = teachers.map(teacher => {
            if (teacher.id === selectedTeacherId) {
                const newPaid = teacher.paid + amount;
                const newRemaining = teacher.totalSalary - newPaid;
                const newMonthsPaid = [...teacher.monthsPaid, { month: salaryMonth, amount, date: salaryDate }];
                return {
                    ...teacher,
                    paid: newPaid,
                    remaining: newRemaining,
                    lastPaymentDate: salaryDate,
                    monthsPaid: newMonthsPaid
                };
            }
            return teacher;
        });

        setTeachersList(updated);
        await saveTeachers(updated);
        setShowSalaryModal(false);
        setSalaryAmount(''); setSalaryMonth(''); setSalaryDate('');
    };

    return (
        <div>
            <div className="flex-between">
                <h2>Teachers Record</h2>
                <button className="btn-blue" onClick={() => setShowAddModal(true)}>+ Add New Teacher</button>
            </div>

            <div className="table-container" style={{ overflowX: 'auto', maxHeight: '60vh' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Subject</th>
                            <th>Qualification</th>
                            <th>Phone / Email</th>
                            <th>Total Salary</th>
                            <th>Paid</th>
                            <th>Remaining</th>
                            <th>Last Paid</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teachers.length === 0 ? (
                            <tr><td colSpan="9" style={{ textAlign: 'center' }}>No teachers found.</td></tr>
                        ) : (
                            teachers.map(t => (
                                <tr key={t.id}>
                                    <td>{t.name}</td>
                                    <td>{t.subject}</td>
                                    <td>{t.qualification}</td>
                                    <td>{t.phone} <br /><small>{t.email}</small></td>
                                    <td>Rs {t.totalSalary}</td>
                                    <td>Rs {t.paid}</td>
                                    <td style={{ color: t.remaining > 0 ? 'var(--danger)' : 'var(--primary-green)' }}>
                                        Rs {t.remaining}
                                    </td>
                                    <td>{t.lastPaymentDate}</td>
                                    <td>
                                        <button className="btn-green" onClick={() => openSalaryModal(t.id)}>Pay Salary</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Add New Teacher</h3>
                        <form onSubmit={handleAddTeacher}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" required value={name} onChange={e => setName(e.target.value)} />
                            </div>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Subject</label>
                                    <input type="text" required value={subject} onChange={e => setSubject(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Qualification</label>
                                    <input type="text" required value={qualification} onChange={e => setQualification(e.target.value)} />
                                </div>
                            </div>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Phone</label>
                                    <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Email</label>
                                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Total Monthly Salary</label>
                                <input type="number" required value={totalSalary} onChange={e => setTotalSalary(e.target.value)} />
                            </div>
                            <div className="flex-gap" style={{ marginTop: '1rem' }}>
                                <button type="submit" className="btn-blue">Save Teacher</button>
                                <button type="button" className="btn-danger" onClick={() => setShowAddModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showSalaryModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Pay Salary</h3>
                        <form onSubmit={handlePaySalary}>
                            <div className="form-group">
                                <label>Amount Paid</label>
                                <input type="number" required value={salaryAmount} onChange={e => setSalaryAmount(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>For Month</label>
                                <select required value={salaryMonth} onChange={e => setSalaryMonth(e.target.value)}>
                                    <option value="">Select Month</option>
                                    <option>January</option><option>February</option><option>March</option>
                                    <option>April</option><option>May</option><option>June</option>
                                    <option>July</option><option>August</option><option>September</option>
                                    <option>October</option><option>November</option><option>December</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Payment Date</label>
                                <input type="date" required value={salaryDate} onChange={e => setSalaryDate(e.target.value)} />
                            </div>
                            <div className="flex-gap" style={{ marginTop: '1rem' }}>
                                <button type="submit" className="btn-green">Pay Salary</button>
                                <button type="button" className="btn-danger" onClick={() => setShowSalaryModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Teachers;
