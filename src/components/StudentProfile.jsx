import React, { useState } from 'react';
import Invoice from './Invoice'; // We reuse Invoice for Fee History

function StudentProfile({ student, onClose }) {
    const [activeTab, setActiveTab] = useState('info');

    if (!student) return null;

    return (
        <div className="modal-overlay">
            <div className="modal" style={{ maxWidth: '900px', padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* Profile Header */}
                <div style={headerStyle}>
                    <div className="flex-between">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            {student.childPhoto ? (
                                <img src={student.childPhoto} alt={student.name} style={avatarStyle} />
                            ) : (
                                <div style={{ ...avatarStyle, background: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#000' }}>
                                    {student.name.charAt(0)}
                                </div>
                            )}
                            <div>
                                <h2 style={{ margin: 0, fontSize: '2rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-light)', textShadow: 'none' }}>{student.name}</h2>
                                <p style={{ color: 'var(--primary-blue)', fontSize: '1.2rem', margin: '5px 0' }}>Class: {student.studentClass}</p>
                            </div>
                        </div>
                        <button className="btn-danger" onClick={onClose} style={{ alignSelf: 'flex-start', padding: '0.6rem 1.2rem' }}>
                            ✖ Close Profile
                        </button>
                    </div>

                    {/* Tabs */}
                    <div style={tabsContainer}>
                        <button style={activeTab === 'info' ? activeTabStyle : tabStyle} onClick={() => setActiveTab('info')}>Personal Info</button>
                        <button style={activeTab === 'parents' ? activeTabStyle : tabStyle} onClick={() => setActiveTab('parents')}>Parents Details</button>
                        <button style={activeTab === 'fees' ? activeTabStyle : tabStyle} onClick={() => setActiveTab('fees')}>Fee History</button>
                        <button style={activeTab === 'attendance' ? activeTabStyle : tabStyle} onClick={() => setActiveTab('attendance')}>Attendance (Coming Soon)</button>
                        <button style={activeTab === 'exams' ? activeTabStyle : tabStyle} onClick={() => setActiveTab('exams')}>Exams (Coming Soon)</button>
                    </div>
                </div>

                {/* Tab Content Area */}
                <div style={{ padding: '2rem', flexGrow: 1 }}>

                    {/* INFO TAB */}
                    {activeTab === 'info' && (
                        <div>
                            <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Personal Information</h3>
                            <div style={gridStyle}>
                                <div><strong>Full Name:</strong> <p>{student.name}</p></div>
                                <div><strong>Date of Birth:</strong> <p>{student.dob}</p></div>
                                <div><strong>Class Enrolled:</strong> <p>{student.studentClass}</p></div>
                                <div><strong>Phone Number:</strong> <p>{student.phone}</p></div>
                                <div><strong>Home Address:</strong> <p>{student.address}</p></div>
                                <div><strong>Admission ID:</strong> <p>{student.id}</p></div>
                            </div>
                        </div>
                    )}

                    {/* PARENTS TAB */}
                    {activeTab === 'parents' && (
                        <div>
                            <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Parents Details</h3>
                            <div style={gridStyle}>
                                <div><strong>Father's Name:</strong> <p>{student.father}</p></div>
                                <div><strong>Mother's Name:</strong> <p>{student.mother}</p></div>
                            </div>
                            <h4 style={{ marginTop: '20px', color: 'var(--primary-blue)' }}>Father ID Card Documents</h4>
                            {student.fatherIdCard ? (
                                <img src={student.fatherIdCard} alt="Father ID Card" style={{ maxWidth: '100%', borderRadius: '12px', border: '1px solid var(--glass-border)', marginTop: '10px' }} />
                            ) : (
                                <p style={{ color: 'var(--text-muted)' }}>No ID card document uploaded for this student.</p>
                            )}
                        </div>
                    )}

                    {/* FEES TAB */}
                    {activeTab === 'fees' && (
                        <div style={{ position: 'relative' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                <h3>Fee Record & Transactions</h3>
                            </div>
                            {/* We embed Invoice Component inside the tab but hide its print buttons via CSS or props if we wanted to. For now, it works great natively. */}
                            <div style={{ background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px' }}>
                                <Invoice student={student} isEmbedded={true} />
                            </div>
                        </div>
                    )}

                    {/* ATTENDANCE TAB */}
                    {activeTab === 'attendance' && (
                        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                            <h3 style={{ color: 'var(--primary-blue)' }}>Attendance Tracking</h3>
                            <p>This module is currently under development. Daily attendance records will appear here.</p>
                        </div>
                    )}

                    {/* EXAMS TAB */}
                    {activeTab === 'exams' && (
                        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                            <h3 style={{ color: 'var(--primary-green)' }}>Examination Results</h3>
                            <p>This module is currently under development. Term-wise marks and grades will appear here.</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

const headerStyle = {
    background: 'linear-gradient(to right, rgba(0, 50, 100, 0.8), rgba(0, 100, 150, 0.8))',
    padding: '2rem 2rem 0 2rem',
    borderTopLeftRadius: '20px',
    borderTopRightRadius: '20px',
    borderBottom: '1px solid var(--glass-border)'
};

const avatarStyle = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid var(--primary-blue)',
    boxShadow: '0 0 15px rgba(0, 210, 255, 0.5)'
};

const tabsContainer = {
    display: 'flex',
    gap: '20px',
    marginTop: '30px',
    overflowX: 'auto'
};

const baseTabStyle = {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    fontSize: '1.1rem',
    fontWeight: '600',
    padding: '10px 15px',
    cursor: 'pointer',
    borderBottom: '3px solid transparent',
    borderRadius: '0',
    boxShadow: 'none',
    whiteSpace: 'nowrap'
};

const tabStyle = {
    ...baseTabStyle,
};

const activeTabStyle = {
    ...baseTabStyle,
    color: 'var(--primary-blue)',
    borderBottom: '3px solid var(--primary-blue)'
};

const gridStyle = {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px', fontSize: '1.1rem'
};

export default StudentProfile;
