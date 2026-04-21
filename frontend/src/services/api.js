import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.token) {
            req.headers.Authorization = `Bearer ${user.token}`;
        }
    } catch (err) {
        console.error('Auth interceptor error:', err);
    }
    return req;
});

export const login = (formData) => API.post('/auth/login', formData);
export const signup = (formData) => API.post('/auth/signup', formData);

export const fetchPatients = () => API.get('/patients');
export const createPatient = (data) => API.post('/patients', data);
export const updatePatient = (id, data) => API.put(`/patients/${id}`, data);
export const deletePatient = (id) => API.delete(`/patients/${id}`);

export const fetchDoctors = () => API.get('/doctors');
export const addDoctor = (data) => API.post('/doctors', data);
export const updateDoctor = (id, data) => API.put(`/doctors/${id}`, data);
export const deleteDoctor = (id) => API.delete(`/doctors/${id}`);

export const fetchAppointments = () => API.get('/appointments');
export const createAppointment = (data) => API.post('/appointments', data);
export const updateAppointment = (id, data) => API.put(`/appointments/${id}`, data);
export const cancelAppointment = (id) => API.delete(`/appointments/${id}`);

export const fetchBills = () => API.get('/bills');
export const generateBill = (data) => API.post('/bills', data);
export const updateBill = (id, data) => API.put(`/bills/${id}`, data);
export const deleteBill = (id) => API.delete(`/bills/${id}`);

export const fetchPharmacy = () => API.get('/pharmacy');
export const addMedicine = (data) => API.post('/pharmacy', data);
export const updateMedicine = (id, data) => API.put(`/pharmacy/${id}`, data);
export const deleteMedicine = (id) => API.delete(`/pharmacy/${id}`);

export const fetchLabReports = () => API.get('/lab');
export const createLabReport = (data) => API.post('/lab', data);
export const updateLabReport = (id, data) => API.put(`/lab/${id}`, data);
export const deleteLabReport = (id) => API.delete(`/lab/${id}`);

export const fetchInventory = () => API.get('/inventory');
export const addInventoryItem = (data) => API.post('/inventory', data);
export const updateInventoryItem = (id, data) => API.put(`/inventory/${id}`, data);
export const deleteInventoryItem = (id) => API.delete(`/inventory/${id}`);

export default API;
