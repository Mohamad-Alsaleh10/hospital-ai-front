// src/services/api-service.js
import axios from 'axios';
import { getToken } from './AuthService'; // تأكد من وجود هذا المسار

// عنوان الـ API الأساسي من متغيرات البيئة
const API_URL = import.meta.env.VITE_API_BASE_URL;

// ===============================================
// الدوال الخاصة بالأطباء (Doctors)
// ===============================================

// دالة لجلب جميع الأطباء
export const getDoctors = async () => {
    try {
        const response = await axios.get(`${API_URL}/doctors`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.doctors;
    } catch (error) {
        console.error('Error fetching doctors:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لجلب طبيب واحد
export const getDoctor = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/doctors/${id}`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.doctor;
    } catch (error) {
        console.error('Error fetching doctor:', error.response?.data || error.message);
        throw error;
    }
};

// ===============================================
// الدوال الخاصة بالمواعيد (Appointments)
// ===============================================

// دالة لجلب جميع المواعيد
export const getAppointments = async () => {
    try {
        const response = await axios.get(`${API_URL}/appointments`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.appointments;
    } catch (error) {
        console.error('Error fetching appointments:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لإضافة موعد جديد
export const addAppointment = async (data) => {
    try {
        const response = await axios.post(`${API_URL}/appointments`, data, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.appointment;
    } catch (error) {
        console.error('Error adding appointment:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لتحديث موعد
export const updateAppointment = async (id, data) => {
    try {
        const response = await axios.put(`${API_URL}/appointments/${id}`, data, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.appointment;
    } catch (error) {
        console.error('Error updating appointment:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لحذف موعد
export const deleteAppointment = async (id) => {
    try {
        await axios.delete(`${API_URL}/appointments/${id}`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
    } catch (error) {
        console.error('Error deleting appointment:', error.response?.data || error.message);
        throw error;
    }
};

// ===============================================
// الدوال الخاصة بوصفات الأدوية (Prescriptions) - NEW FUNCTIONS
// ===============================================

// دالة لجلب جميع وصفات الأدوية
export const getPrescriptions = async () => {
    try {
        const response = await axios.get(`${API_URL}/prescriptions`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.prescriptions;
    } catch (error) {
        console.error('Error fetching prescriptions:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لإضافة وصفة دواء جديدة
export const addPrescription = async (data) => {
    try {
        const response = await axios.post(`${API_URL}/prescriptions`, data, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.prescription;
    } catch (error) {
        console.error('Error adding prescription:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لتحديث وصفة دواء
export const updatePrescription = async (id, data) => {
    try {
        const response = await axios.put(`${API_URL}/prescriptions/${id}`, data, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data.prescription;
    } catch (error) {
        console.error('Error updating prescription:', error.response?.data || error.message);
        throw error;
    }
};

// دالة لحذف وصفة دواء
export const deletePrescription = async (id) => {
    try {
        await axios.delete(`${API_URL}/prescriptions/${id}`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
    } catch (error) {
        console.error('Error deleting prescription:', error.response?.data || error.message);
        throw error;
    }
};
