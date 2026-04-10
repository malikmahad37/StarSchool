import { supabase } from './supabase';

const STUDENTS_KEY = 'sms_students';
const TEACHERS_KEY = 'sms_teachers';
const ATTENDANCE_KEY = 'sms_attendance';
const TIMETABLE_KEY = 'sms_timetable';
const EXAMS_KEY = 'sms_exams';
const SETTINGS_KEY = 'sms_settings';

async function getItem(key) {
    const { data, error } = await supabase.from('key_value_store').select('data').eq('id', key).single();
    if (error || !data) {
        if (error && error.code !== 'PGRST116') { // Ignore "no rows returned"
            console.error(`Error loading ${key}:`, error);
        }
        return null;
    }
    return data.data;
}

async function setItem(key, value) {
    const { error } = await supabase.from('key_value_store').upsert({ id: key, data: value });
    if (error) {
        console.error(`Error saving ${key}:`, error);
    }
}

export const getStudents = async () => {
    const data = await getItem(STUDENTS_KEY);
    return data ? data : [];
};

export const saveStudents = async (students) => {
    await setItem(STUDENTS_KEY, students);
};

export const getTeachers = async () => {
    const data = await getItem(TEACHERS_KEY);
    return data ? data : [];
};

export const saveTeachers = async (teachers) => {
    await setItem(TEACHERS_KEY, teachers);
};

export const getAttendance = async () => {
    const data = await getItem(ATTENDANCE_KEY);
    return data ? data : [];
};

export const saveAttendance = async (attendance) => {
    await setItem(ATTENDANCE_KEY, attendance);
};

export const getTimetable = async () => {
    const data = await getItem(TIMETABLE_KEY);
    return data ? data : [];
};

export const saveTimetable = async (timetable) => {
    await setItem(TIMETABLE_KEY, timetable);
};

export const getExams = async () => {
    const data = await getItem(EXAMS_KEY);
    return data ? data : [];
};

export const saveExams = async (exams) => {
    await setItem(EXAMS_KEY, exams);
};

export const getSettings = async () => {
    const data = await getItem(SETTINGS_KEY);
    return data || { classes: [], subjects: [] };
};

export const saveSettings = async (settings) => {
    await setItem(SETTINGS_KEY, settings);
};
