import React, { useState } from 'react';
import Students from './Students';
import Teachers from './Teachers';
import Overview from './Overview';
import Attendance from './Attendance';
import Timetable from './Timetable';
import Exams from './Exams';
import Settings from './Settings';

function Dashboard({ onLogout }) {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="app-container">
            <div className="sidebar">
                <h2>The Star School</h2>
                <ul>
                    <li
                        className={activeTab === 'overview' ? 'active' : ''}
                        onClick={() => setActiveTab('overview')}
                    >
                        Overview
                    </li>
                    <li
                        className={activeTab === 'students' ? 'active' : ''}
                        onClick={() => setActiveTab('students')}
                    >
                        Students
                    </li>
                    <li
                        className={activeTab === 'teachers' ? 'active' : ''}
                        onClick={() => setActiveTab('teachers')}
                    >
                        Teachers
                    </li>
                    <li
                        className={activeTab === 'attendance' ? 'active' : ''}
                        onClick={() => setActiveTab('attendance')}
                    >
                        Attendance
                    </li>
                    <li
                        className={activeTab === 'timetable' ? 'active' : ''}
                        onClick={() => setActiveTab('timetable')}
                    >
                        Timetable
                    </li>
                    <li
                        className={activeTab === 'exams' ? 'active' : ''}
                        onClick={() => setActiveTab('exams')}
                    >
                        Exams
                    </li>
                    <li
                        className={activeTab === 'settings' ? 'active' : ''}
                        onClick={() => setActiveTab('settings')}
                    >
                        Settings
                    </li>
                    <li onClick={onLogout} style={{ marginTop: 'auto', color: 'var(--danger)' }}>
                        Logout
                    </li>
                </ul>
            </div>
            <div className="main-content">
                {activeTab === 'overview' && <Overview />}
                {activeTab === 'students' && <Students />}
                {activeTab === 'teachers' && <Teachers />}
                {activeTab === 'attendance' && <Attendance />}
                {activeTab === 'timetable' && <Timetable />}
                {activeTab === 'exams' && <Exams />}
                {activeTab === 'settings' && <Settings />}
            </div>
        </div>
    );
}

export default Dashboard;
