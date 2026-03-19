import localforage from 'localforage';

const STUDENTS_KEY = 'sms_students';
const TEACHERS_KEY = 'sms_teachers';
const ATTENDANCE_KEY = 'sms_attendance';
const TIMETABLE_KEY = 'sms_timetable';
const EXAMS_KEY = 'sms_exams';
const SETTINGS_KEY = 'sms_settings';

localforage.config({
    name: 'SchoolManagementSystem',
    storeName: 'sms_store'
});

export const getStudents = async () => {
    const data = await localforage.getItem(STUDENTS_KEY);
    return data ? data : [];
};

export const saveStudents = async (students) => {
    await localforage.setItem(STUDENTS_KEY, students);
};

export const getTeachers = async () => {
    const data = await localforage.getItem(TEACHERS_KEY);
    return data ? data : [];
};

export const saveTeachers = async (teachers) => {
    await localforage.setItem(TEACHERS_KEY, teachers);
};

export const getAttendance = async () => {
    const data = await localforage.getItem(ATTENDANCE_KEY);
    return data ? data : [];
};

export const saveAttendance = async (attendance) => {
    await localforage.setItem(ATTENDANCE_KEY, attendance);
};

export const getTimetable = async () => {
    const data = await localforage.getItem(TIMETABLE_KEY);
    return data ? data : [];
};

export const saveTimetable = async (timetable) => {
    await localforage.setItem(TIMETABLE_KEY, timetable);
};

export const getExams = async () => {
    const data = await localforage.getItem(EXAMS_KEY);
    return data ? data : [];
};

export const saveExams = async (exams) => {
    await localforage.setItem(EXAMS_KEY, exams);
};

export const getSettings = async () => {
    const data = await localforage.getItem(SETTINGS_KEY);
    return data || { classes: [], subjects: [] };
};

export const saveSettings = async (settings) => {
    await localforage.setItem(SETTINGS_KEY, settings);
};
