import React, { useState, useEffect } from 'react';
import { getStudents, getTeachers } from '../services/storage';

function Overview() {
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalTeachers: 0,
        totalRevenueReceived: 0,
        totalPendingDues: 0,
        totalSalaryPaid: 0,
        totalSalaryRemaining: 0
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const students = await getStudents();
        const teachers = await getTeachers();

        let revenue = 0;
        let dues = 0;
        students.forEach(s => {
            revenue += s.paid;
            dues += s.dues;
        });

        let salaryPaid = 0;
        let salaryRem = 0;
        teachers.forEach(t => {
            salaryPaid += t.paid;
            salaryRem += t.remaining;
        });

        setStats({
            totalStudents: students.length,
            totalTeachers: teachers.length,
            totalRevenueReceived: revenue,
            totalPendingDues: dues,
            totalSalaryPaid: salaryPaid,
            totalSalaryRemaining: salaryRem
        });
    };

    return (
        <div>
            <div className="flex-between">
                <h2>Welcome to The Star School</h2>
                <button className="btn-blue" onClick={loadData}>Refresh Data</button>
            </div>

            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                System Overview & Analytics
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>

                {/* Students Widget */}
                <div style={widgetStyle}>
                    <h4 style={widgetTitle}>Total Students</h4>
                    <p style={widgetValue}>{stats.totalStudents}</p>
                </div>

                {/* Teachers Widget */}
                <div style={widgetStyle}>
                    <h4 style={widgetTitle}>Total Teachers</h4>
                    <p style={widgetValue}>{stats.totalTeachers}</p>
                </div>

                {/* Revenue Widget */}
                <div style={widgetStyle}>
                    <h4 style={widgetTitle}>Total Revenue Collected</h4>
                    <p style={{ ...widgetValue, color: 'var(--primary-blue)' }}>Rs {stats.totalRevenueReceived.toLocaleString()}</p>
                </div>

                {/* Pending Fees Widget */}
                <div style={widgetStyle}>
                    <h4 style={widgetTitle}>Total Pending Fee Dues</h4>
                    <p style={{ ...widgetValue, color: 'var(--danger)' }}>Rs {stats.totalPendingDues.toLocaleString()}</p>
                </div>

                {/* Salary Paid Widget */}
                <div style={widgetStyle}>
                    <h4 style={widgetTitle}>Total Salary Paid</h4>
                    <p style={widgetValue}>Rs {stats.totalSalaryPaid.toLocaleString()}</p>
                </div>

                {/* Salary Remaining Widget */}
                <div style={widgetStyle}>
                    <h4 style={widgetTitle}>Remaining Salary to Pay</h4>
                    <p style={{ ...widgetValue, color: 'var(--danger)' }}>Rs {stats.totalSalaryRemaining.toLocaleString()}</p>
                </div>

            </div>
        </div>
    );
}

const widgetStyle = {
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: 'var(--glass-shadow)',
    textAlign: 'center',
    transition: 'transform 0.3s ease'
};

const widgetTitle = {
    color: 'var(--text-muted)',
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '1rem'
};

const widgetValue = {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: 'var(--text-light)',
    margin: 0
};

export default Overview;
