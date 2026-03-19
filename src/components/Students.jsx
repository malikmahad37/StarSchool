import React, { useState, useEffect } from 'react';
import { getStudents, saveStudents, getSettings } from '../services/storage';
import Invoice from './Invoice';
import StudentProfile from './StudentProfile';

function Students() {
    const [students, setStudentsList] = useState([]);
    const [masterClasses, setMasterClasses] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showFeeModal, setShowFeeModal] = useState(false);
    const [showInvoiceModal, setShowInvoiceModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [selectedStudentId, setSelectedStudentId] = useState(null);
    const [invoiceStudent, setInvoiceStudent] = useState(null);
    const [profileStudent, setProfileStudent] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    // Search & Filter State
    const [searchQuery, setSearchQuery] = useState('');
    const [filterClass, setFilterClass] = useState('');

    // Add Student Form State
    const [name, setName] = useState('');
    const [studentClass, setStudentClass] = useState('');
    const [father, setFather] = useState('');
    const [mother, setMother] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [totalFee, setTotalFee] = useState(0);
    const [childPhoto, setChildPhoto] = useState(null);
    const [fatherIdCard, setFatherIdCard] = useState(null);

    // Fee Form State
    const [feeAmount, setFeeAmount] = useState('');
    const [feeMonth, setFeeMonth] = useState('');
    const [feeDate, setFeeDate] = useState(new Date().toISOString().split('T')[0]);
    const [paperFunds, setPaperFunds] = useState('');
    const [resourceCharges, setResourceCharges] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getStudents();
        setStudentsList(data);
        const settings = await getSettings();
        setMasterClasses(settings.classes || []);
    };

    const handleFileChange = (e, setFileFn) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFileFn(reader.result); // Save Base64
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddStudent = async (e) => {
        e.preventDefault();
        const newStudent = {
            id: Date.now().toString(),
            name,
            studentClass,
            father,
            mother,
            address,
            phone,
            dob,
            totalFee: Number(totalFee),
            paid: 0,
            dues: Number(totalFee),
            monthsPaid: [],
            childPhoto,
            fatherIdCard
        };
        const updated = [...students, newStudent];
        setStudentsList(updated);
        await saveStudents(updated);
        setShowAddModal(false);
        resetAddForm();
    };

    const resetAddForm = () => {
        setName(''); setStudentClass(''); setFather(''); setMother('');
        setAddress(''); setPhone(''); setDob(''); setTotalFee(0);
        setChildPhoto(null); setFatherIdCard(null);
        setIsEditing(false);
        setSelectedStudentId(null);
        setFeeAmount(''); setFeeMonth(''); setFeeDate(new Date().toISOString().split('T')[0]); setPaperFunds(''); setResourceCharges('');
    };

    const openEditModal = (student) => {
        setIsEditing(true);
        setSelectedStudentId(student.id);
        setName(student.name);
        setStudentClass(student.studentClass);
        setFather(student.father);
        setMother(student.mother);
        setAddress(student.address);
        setPhone(student.phone);
        setDob(student.dob);
        setTotalFee(student.totalFee);
        setChildPhoto(student.childPhoto);
        setFatherIdCard(student.fatherIdCard);
        setShowAddModal(true);
    };

    const handleEditStudent = async (e) => {
        e.preventDefault();
        const updated = students.map(s => {
            if (s.id === selectedStudentId) {
                return {
                    ...s,
                    name, studentClass, father, mother, address, phone, dob,
                    totalFee: Number(totalFee),
                    dues: Number(totalFee) - s.paid, // Recalculate dues based on new total
                    childPhoto, fatherIdCard
                };
            }
            return s;
        });
        setStudentsList(updated);
        await saveStudents(updated);
        setShowAddModal(false);
        resetAddForm();
    };

    const openFeeModal = (id) => {
        setSelectedStudentId(id);
        setShowFeeModal(true);
    };

    const openInvoiceModal = (student) => {
        setInvoiceStudent(student);
        setShowInvoiceModal(true);
    };

    const openProfileModal = (student) => {
        setProfileStudent(student);
        setShowProfileModal(true);
    };

    const handleUpdateFee = async (e) => {
        e.preventDefault();
        const fAmount = Number(feeAmount) || 0;
        const pFunds = Number(paperFunds) || 0;
        const rCharges = Number(resourceCharges) || 0;

        // Total additional to pay this time
        const amountToPayNow = fAmount + pFunds + rCharges;

        const updated = students.map(student => {
            if (student.id === selectedStudentId) {

                // Before updating, add new charges to total required
                const updatedTotalFee = student.totalFee + pFunds + rCharges;
                const newPaid = student.paid + amountToPayNow;
                // Dues is Total Fee (including all extra charges ever added) minus Paid
                const newDues = updatedTotalFee - newPaid;

                const newMonthsPaid = [...student.monthsPaid, {
                    month: feeMonth,
                    feeAmount: fAmount,
                    paperFunds: pFunds,
                    resourceCharges: rCharges,
                    totalPaidThisTime: amountToPayNow,
                    date: feeDate
                }];

                return {
                    ...student,
                    totalFee: updatedTotalFee,
                    paid: newPaid,
                    dues: newDues,
                    monthsPaid: newMonthsPaid
                };
            }
            return student;
        });

        setStudentsList(updated);
        await saveStudents(updated);
        setShowFeeModal(false);
        resetAddForm();
    };

    const filteredStudents = students.filter(s => {
        const matchName = s.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchClass = filterClass ? s.studentClass === filterClass : true;
        return matchName && matchClass;
    });

    // Get unique classes for filter dropdown
    const uniqueClasses = [...new Set(students.map(s => s.studentClass))].filter(Boolean);

    return (
        <div>
            <div className="flex-between">
                <h2>Students Record</h2>
                <button className="btn-blue" onClick={() => setShowAddModal(true)}>+ Add New Student</button>
            </div>

            <div className="flex-gap" style={{ margin: '1rem 0' }}>
                <div style={{ flex: 2 }}>
                    <input
                        type="text"
                        placeholder="Search by student name..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{ marginBottom: 0 }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <select
                        value={filterClass}
                        onChange={e => setFilterClass(e.target.value)}
                        style={{ marginBottom: 0 }}
                    >
                        <option value="">All Classes</option>
                        {uniqueClasses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            <div className="table-container" style={{ overflowX: 'auto', maxHeight: '60vh' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Photo</th>
                            <th>Name</th>
                            <th>Class</th>
                            <th>Father/Mother</th>
                            <th>Phone</th>
                            <th>Total Required</th>
                            <th>Total Paid</th>
                            <th>Pending Dues</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length === 0 ? (
                            <tr><td colSpan="9" style={{ textAlign: 'center' }}>No students found.</td></tr>
                        ) : (
                            filteredStudents.map(s => (
                                <tr key={s.id}>
                                    <td>
                                        {s.childPhoto ?
                                            <img src={s.childPhoto} alt={s.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                            : 'No img'
                                        }
                                    </td>
                                    <td>{s.name}</td>
                                    <td>{s.studentClass}</td>
                                    <td>{s.father} / {s.mother}</td>
                                    <td>{s.phone}</td>
                                    <td>Rs {s.totalFee}</td>
                                    <td>Rs {s.paid}</td>
                                    <td style={{ color: s.dues > 0 ? 'var(--danger)' : 'var(--primary-green)', fontWeight: 'bold' }}>
                                        Rs {s.dues}
                                    </td>
                                    <td style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        <button className="btn-blue" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} onClick={() => openProfileModal(s)}>Profile</button>
                                        <button className="btn-blue" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', background: '#333', color: '#fff', boxShadow: 'none' }} onClick={() => openEditModal(s)}>Edit</button>
                                        <button className="btn-green" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} onClick={() => openFeeModal(s.id)}>Pay Fee</button>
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
                        <h3>{isEditing ? 'Edit Student Details' : 'Add New Student'}</h3>
                        <form onSubmit={isEditing ? handleEditStudent : handleAddStudent}>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Name</label>
                                    <input type="text" required value={name} onChange={e => setName(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Class</label>
                                    <select required value={studentClass} onChange={e => setStudentClass(e.target.value)} style={{ margin: 0 }}>
                                        <option value="">Select Class</option>
                                        {masterClasses.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Father's Name</label>
                                    <input type="text" required value={father} onChange={e => setFather(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Mother's Name</label>
                                    <input type="text" required value={mother} onChange={e => setMother(e.target.value)} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Address</label>
                                <input type="text" required value={address} onChange={e => setAddress(e.target.value)} />
                            </div>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Phone</label>
                                    <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>DOB</label>
                                    <input type="date" required value={dob} onChange={e => setDob(e.target.value)} />
                                </div>
                            </div>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Base Total Tuition Fee</label>
                                    <input type="number" required value={totalFee} onChange={e => setTotalFee(e.target.value)} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Child Photo</label>
                                <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setChildPhoto)} />
                            </div>
                            <div className="form-group">
                                <label>Father ID Card Back/Front</label>
                                <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setFatherIdCard)} />
                            </div>

                            <div className="flex-gap" style={{ marginTop: '1rem' }}>
                                <button type="submit" className="btn-blue">{isEditing ? 'Update Student' : 'Save Student'}</button>
                                <button type="button" className="btn-danger" onClick={() => { setShowAddModal(false); resetAddForm(); }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showFeeModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Update Fee & Dues</h3>
                        {students.find(s => s.id === selectedStudentId) && (
                            <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                                <p><strong>Student:</strong> {students.find(s => s.id === selectedStudentId).name}</p>
                                <p><strong>Base Total Tuition Fee:</strong> Rs {students.find(s => s.id === selectedStudentId).totalFee}</p>
                                <p style={{ color: 'var(--danger)', fontSize: '1.2rem', marginTop: '0.5rem' }}>
                                    <strong>Current Pending Dues:</strong> Rs {students.find(s => s.id === selectedStudentId).dues}
                                </p>
                            </div>
                        )}
                        <form onSubmit={handleUpdateFee}>
                            <div className="form-group">
                                <label>Monthly Tuition Fee Paid (Rs)</label>
                                <input type="number" required value={feeAmount} onChange={e => setFeeAmount(e.target.value)} />
                            </div>
                            <div className="flex-gap">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Paper Funds Paid</label>
                                    <input type="number" placeholder="Optional" value={paperFunds} onChange={e => setPaperFunds(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Resource Charges Paid</label>
                                    <input type="number" placeholder="Optional" value={resourceCharges} onChange={e => setResourceCharges(e.target.value)} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Paying For Month</label>
                                <select required value={feeMonth} onChange={e => setFeeMonth(e.target.value)}>
                                    <option value="">Select Month</option>
                                    <option>January</option><option>February</option><option>March</option>
                                    <option>April</option><option>May</option><option>June</option>
                                    <option>July</option><option>August</option><option>September</option>
                                    <option>October</option><option>November</option><option>December</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Payment Date</label>
                                <input type="date" required value={feeDate} onChange={e => setFeeDate(e.target.value)} />
                            </div>
                            <div className="flex-gap" style={{ marginTop: '1rem' }}>
                                <button type="submit" className="btn-green">Submit Payment</button>
                                <button type="button" className="btn-danger" onClick={() => setShowFeeModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showInvoiceModal && invoiceStudent && (
                <Invoice student={invoiceStudent} onClose={() => setShowInvoiceModal(false)} />
            )}

            {showProfileModal && profileStudent && (
                <StudentProfile student={profileStudent} onClose={() => setShowProfileModal(false)} />
            )}
        </div>
    );
}

export default Students;
