import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = process.env.EXPO_PUBLIC_BASE_URL;

// Async Thunks
export const fetchDoctorDashboard = createAsyncThunk(
    'doctor/fetchDashboard',
    async (doctorId) => {
        const response = await fetch(`${API_URL}/doctor/dashboard/${doctorId}`);
        if (!response.ok) throw new Error('Failed to fetch dashboard data');
        const data = await response.json();
        return data;
    }
);

export const fetchDoctorAppointments = createAsyncThunk(
    'doctor/fetchAppointments',
    async (doctorId) => {
        const response = await fetch(`${API_URL}/doctor/appointments/${doctorId}`);
        if (!response.ok) throw new Error('Failed to fetch appointments');
        return response.json();
    }
);

export const fetchDoctorPatients = createAsyncThunk(
    'doctor/fetchPatients',
    async (doctorId) => {
        const response = await fetch(`${API_URL}/doctor/patients/${doctorId}`);
        if (!response.ok) throw new Error('Failed to fetch patients');
        return response.json();
    }
);

export const fetchDoctorPayments = createAsyncThunk(
    'doctor/fetchPayments',
    async (doctorId) => {
        const response = await fetch(`${API_URL}/doctor/payments/${doctorId}`);
        if (!response.ok) throw new Error('Failed to fetch payments');
        return response.json();
    }
);

export const fetchDoctorProfile = createAsyncThunk(
    'doctor/fetchProfile',
    async (doctorId) => {
        const response = await fetch(`${API_URL}/doctor/profile/${doctorId}`);
        if (!response.ok) throw new Error('Failed to fetch profile');
        return response.json();
    }
);

export const updateDoctorProfile = createAsyncThunk(
    'doctor/updateProfile',
    async ({ doctorId, data }) => {
        const response = await fetch(`${API_URL}/doctor/profile/${doctorId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update profile');
        return response.json();
    }
);

export const fetchDoctorNotifications = createAsyncThunk(
    'doctor/fetchNotifications',
    async (doctorId) => {
        const response = await fetch(`${API_URL}/doctor/notifications/${doctorId}`);
        if (!response.ok) throw new Error('Failed to fetch notifications');
        return response.json();
    }
);

export const markDoctorNotificationRead = createAsyncThunk(
    'doctor/markNotificationRead',
    async (notificationId) => {
        const response = await fetch(`${API_URL}/doctor/notifications/${notificationId}/read`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Failed to mark notification as read');
        return notificationId;
    }
);

export const deleteDoctorNotification = createAsyncThunk(
    'doctor/deleteNotification',
    async (notificationId) => {
        const response = await fetch(`${API_URL}/doctor/notifications/${notificationId}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete notification');
        return notificationId;
    }
);

export const addPatient = createAsyncThunk(
    'doctor/addPatient',
    async (patientData) => {
        const response = await fetch(`${API_URL}/patient/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(patientData),
        });
        if (!response.ok) throw new Error('Failed to add patient');
        return response.json();
    }
);

export const bookAppointmentByDoctor = createAsyncThunk(
    'doctor/bookAppointment',
    async (appointmentData) => {
        const response = await fetch(`${API_URL}/doctor/appointments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(appointmentData),
        });
        if (!response.ok) throw new Error('Failed to book appointment');
        return response.json();
    }
);

const initialState = {
    profile: null,
    dashboard: null,
    appointments: [],
    patientsList: [],
    payments: [],
    notifications: [],
    loading: {
        dashboard: false,
        appointments: false,
        patients: false,
        payments: false,
        profile: false,
        notifications: false,
    },
    error: null,
};

const doctorSlice = createSlice({
    name: 'doctor',
    initialState,
    reducers: {
        clearDoctorData: (state) => {
            return initialState;
        }
    },
    extraReducers: (builder) => {
        // Dashboard
        builder
            .addCase(fetchDoctorDashboard.pending, (state) => {
                state.loading.dashboard = true;
            })
            .addCase(fetchDoctorDashboard.fulfilled, (state, action) => {
                state.loading.dashboard = false;
                state.dashboard = action.payload;
            })
            .addCase(fetchDoctorDashboard.rejected, (state, action) => {
                state.loading.dashboard = false;
                state.error = action.error.message;
            });

        // Appointments
        builder
            .addCase(fetchDoctorAppointments.pending, (state) => {
                state.loading.appointments = true;
            })
            .addCase(fetchDoctorAppointments.fulfilled, (state, action) => {
                state.loading.appointments = false;
                state.appointments = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchDoctorAppointments.rejected, (state, action) => {
                state.loading.appointments = false;
                state.error = action.error.message;
            });

        // Patients List
        builder
            .addCase(fetchDoctorPatients.pending, (state) => {
                state.loading.patients = true;
            })
            .addCase(fetchDoctorPatients.fulfilled, (state, action) => {
                state.loading.patients = false;
                state.patientsList = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchDoctorPatients.rejected, (state, action) => {
                state.loading.patients = false;
                state.error = action.error.message;
            });

        // Payments
        builder
            .addCase(fetchDoctorPayments.pending, (state) => {
                state.loading.payments = true;
            })
            .addCase(fetchDoctorPayments.fulfilled, (state, action) => {
                state.loading.payments = false;
                state.payments = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchDoctorPayments.rejected, (state, action) => {
                state.loading.payments = false;
                state.error = action.error.message;
            });

        // Profile
        builder
            .addCase(fetchDoctorProfile.pending, (state) => {
                state.loading.profile = true;
            })
            .addCase(fetchDoctorProfile.fulfilled, (state, action) => {
                state.loading.profile = false;
                state.profile = action.payload;
            })
            .addCase(fetchDoctorProfile.rejected, (state, action) => {
                state.loading.profile = false;
                state.error = action.error.message;
            })
            // Update Profile
            .addCase(updateDoctorProfile.pending, (state) => {
                state.loading.profile = true;
            })
            .addCase(updateDoctorProfile.fulfilled, (state, action) => {
                state.loading.profile = false;
                state.profile = action.payload;
            })
            .addCase(updateDoctorProfile.rejected, (state, action) => {
                state.loading.profile = false;
                state.error = action.error.message;
            });

        // Notifications
        builder
            .addCase(fetchDoctorNotifications.pending, (state) => {
                state.loading.notifications = true;
            })
            .addCase(fetchDoctorNotifications.fulfilled, (state, action) => {
                state.loading.notifications = false;
                state.notifications = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchDoctorNotifications.rejected, (state, action) => {
                state.loading.notifications = false;
                state.error = action.error.message;
            })
            // Mark Read
            .addCase(markDoctorNotificationRead.fulfilled, (state, action) => {
                const index = state.notifications.findIndex(n => n.id === action.payload || n._id === action.payload);
                if (index !== -1) {
                    state.notifications[index].unread = false;
                }
            })
            // Delete
            .addCase(deleteDoctorNotification.fulfilled, (state, action) => {
                state.notifications = state.notifications.filter(n => n.id !== action.payload && n._id !== action.payload);
            });
    },
});

export const { clearDoctorData } = doctorSlice.actions;
export default doctorSlice.reducer;
