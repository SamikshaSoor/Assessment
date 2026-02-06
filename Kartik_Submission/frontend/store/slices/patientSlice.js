import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = process.env.EXPO_PUBLIC_BASE_URL;

// Async Thunks
export const fetchPatientDashboard = createAsyncThunk(
    'patient/fetchDashboard',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/dashboard/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch dashboard data');
        return response.json();
    }
);

export const fetchPatientAppointments = createAsyncThunk(
    'patient/fetchAppointments',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/appointments/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch appointments');
        return response.json();
    }
);

export const fetchPatientVitals = createAsyncThunk(
    'patient/fetchVitals',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/vitals/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch vitals');
        return response.json();
    }
);

export const fetchPatientPrescriptions = createAsyncThunk(
    'patient/fetchPrescriptions',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/prescriptions/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch prescriptions');
        return response.json();
    }
);

export const fetchPatientRecords = createAsyncThunk(
    'patient/fetchRecords',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/documents/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch records');
        return response.json();
    }
);

export const fetchPatientProfile = createAsyncThunk(
    'patient/fetchProfile',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/profile/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch profile');
        return response.json();
    }
);

export const updatePatientProfile = createAsyncThunk(
    'patient/updateProfile',
    async ({ id, data }) => {
        const response = await fetch(`${API_URL}/patient/profile/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update profile');
        return response.json();
    }
);

export const fetchPatientPayments = createAsyncThunk(
    'patient/fetchPayments',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/payments/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch payments');
        return response.json();
    }
);

export const fetchPatientNotifications = createAsyncThunk(
    'patient/fetchNotifications',
    async (patientId) => {
        const response = await fetch(`${API_URL}/patient/notifications/${patientId}`);
        if (!response.ok) throw new Error('Failed to fetch notifications');
        return response.json();
    }
);

export const markNotificationRead = createAsyncThunk(
    'patient/markNotificationRead',
    async (notificationId) => {
        const response = await fetch(`${API_URL}/patient/notifications/${notificationId}/read`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Failed to mark notification as read');
        return notificationId;
    }
);

export const deleteNotification = createAsyncThunk(
    'patient/deleteNotification',
    async (notificationId) => {
        const response = await fetch(`${API_URL}/patient/notifications/${notificationId}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete notification');
        return notificationId;
    }
);

// Book Appointment
export const bookAppointment = createAsyncThunk(
    'patient/bookAppointment',
    async (appointmentData) => {
        const response = await fetch(`${API_URL}/patient/book`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(appointmentData),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to book appointment');
        }
        return response.json();
    }
);

export const rescheduleAppointment = createAsyncThunk(
    'patient/rescheduleAppointment',
    async ({ appointmentId, data }) => {
        try {
            const response = await fetch(`${API_URL}/patient/reschedule/${appointmentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                let errorMessage = 'Failed to reschedule appointment';
                try {
                    const error = await response.json();
                    errorMessage = error.message || errorMessage;
                } catch (e) {
                    // Response was not JSON (probably a 404 HTML page or server down)
                    errorMessage = `Server error (${response.status}): ${response.statusText}`;
                }
                throw new Error(errorMessage);
            }
            return response.json();
        } catch (error) {
            throw error;
        }
    }
);

export const uploadPatientDocument = createAsyncThunk(
    'patient/uploadDocument',
    async ({ patientId, data }) => {
        const response = await fetch(`${API_URL}/patient/documents/${patientId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to upload document');
        return response.json();
    }
);

export const addPatientVital = createAsyncThunk(
    'patient/addVital',
    async ({ patientId, data }) => {
        const response = await fetch(`${API_URL}/patient/vitals/${patientId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to add vital');
        return response.json();
    }
);

const initialState = {
    profile: null,
    dashboard: null,
    appointments: [],
    vitals: [],
    prescriptions: [],
    records: [],
    payments: [],
    notifications: [],
    selectedAppointment: null, // For rescheduling
    loading: {
        dashboard: false,
        appointments: false,
        vitals: false,
        prescriptions: false,
        records: false,
        profile: false,
        payments: false,
        notifications: false,
        booking: false, // Added for booking
    },
    error: null,
};

const patientSlice = createSlice({
    name: 'patient',
    initialState,
    reducers: {
        clearPatientData: (state) => {
            return initialState;
        },
        clearError: (state) => {
            state.error = null;
        },
        setRescheduleAppointment: (state, action) => {
            state.selectedAppointment = action.payload;
        }
    },
    extraReducers: (builder) => {
        // Dashboard
        builder
            .addCase(fetchPatientDashboard.pending, (state) => {
                state.loading.dashboard = true;
            })
            .addCase(fetchPatientDashboard.fulfilled, (state, action) => {
                state.loading.dashboard = false;
                state.dashboard = action.payload;
            })
            .addCase(fetchPatientDashboard.rejected, (state, action) => {
                state.loading.dashboard = false;
                state.error = action.error.message;
            });

        // Appointments
        builder
            .addCase(fetchPatientAppointments.pending, (state) => {
                state.loading.appointments = true;
            })
            .addCase(fetchPatientAppointments.fulfilled, (state, action) => {
                state.loading.appointments = false;
                state.appointments = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPatientAppointments.rejected, (state, action) => {
                state.loading.appointments = false;
                state.error = action.error.message;
            });

        // Book Appointment
        builder
            .addCase(bookAppointment.pending, (state) => {
                state.loading.booking = true;
                state.error = null;
            })
            .addCase(bookAppointment.fulfilled, (state) => {
                state.loading.booking = false;
                // We don't necessarily need to update state here as we will redirect
            })
            .addCase(bookAppointment.rejected, (state, action) => {
                state.loading.booking = false;
                state.error = action.error.message;
            });

        // Vitals
        builder
            .addCase(fetchPatientVitals.pending, (state) => {
                state.loading.vitals = true;
            })
            .addCase(fetchPatientVitals.fulfilled, (state, action) => {
                state.loading.vitals = false;
                state.vitals = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPatientVitals.rejected, (state, action) => {
                state.loading.vitals = false;
                state.error = action.error.message;
            });

        // Prescriptions
        builder
            .addCase(fetchPatientPrescriptions.pending, (state) => {
                state.loading.prescriptions = true;
            })
            .addCase(fetchPatientPrescriptions.fulfilled, (state, action) => {
                state.loading.prescriptions = false;
                state.prescriptions = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPatientPrescriptions.rejected, (state, action) => {
                state.loading.prescriptions = false;
                state.error = action.error.message;
            });

        // Records (Documents)
        builder
            .addCase(fetchPatientRecords.pending, (state) => {
                state.loading.records = true;
            })
            .addCase(fetchPatientRecords.fulfilled, (state, action) => {
                state.loading.records = false;
                state.records = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPatientRecords.rejected, (state, action) => {
                state.loading.records = false;
                state.error = action.error.message;
            });

        // Profile
        builder
            .addCase(fetchPatientProfile.pending, (state) => {
                state.loading.profile = true;
            })
            .addCase(fetchPatientProfile.fulfilled, (state, action) => {
                state.loading.profile = false;
                state.profile = action.payload;
            })
            .addCase(fetchPatientProfile.rejected, (state, action) => {
                state.loading.profile = false;
                state.error = action.error.message;
            })
            // Update Profile
            .addCase(updatePatientProfile.pending, (state) => {
                state.loading.profile = true;
            })
            .addCase(updatePatientProfile.fulfilled, (state, action) => {
                state.loading.profile = false;
                state.profile = action.payload; // Update profile state
            })
            .addCase(updatePatientProfile.rejected, (state, action) => {
                state.loading.profile = false;
                state.error = action.error.message;
            });

        // Payments
        builder
            .addCase(fetchPatientPayments.pending, (state) => {
                state.loading.payments = true;
            })
            .addCase(fetchPatientPayments.fulfilled, (state, action) => {
                state.loading.payments = false;
                state.payments = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPatientPayments.rejected, (state, action) => {
                state.loading.payments = false;
                state.error = action.error.message;
            });

        // Notifications
        builder
            .addCase(fetchPatientNotifications.pending, (state) => {
                state.loading.notifications = true;
            })
            .addCase(fetchPatientNotifications.fulfilled, (state, action) => {
                state.loading.notifications = false;
                state.notifications = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPatientNotifications.rejected, (state, action) => {
                state.loading.notifications = false;
                state.error = action.error.message;
            })
            // Mark Read
            .addCase(markNotificationRead.fulfilled, (state, action) => {
                const index = state.notifications.findIndex(n => n.id === action.payload || n._id === action.payload);
                if (index !== -1) {
                    state.notifications[index].unread = false;
                }
            })
            // Delete
            .addCase(deleteNotification.fulfilled, (state, action) => {
                state.notifications = state.notifications.filter(n => n.id !== action.payload && n._id !== action.payload);
            })
            // Upload Document
            .addCase(uploadPatientDocument.fulfilled, (state, action) => {
                state.records.unshift(action.payload);
            })
            // Add Vital
            .addCase(addPatientVital.fulfilled, (state, action) => {
                state.vitals.unshift(action.payload);
            });
    },
});

export const { clearPatientData, clearError, setRescheduleAppointment } = patientSlice.actions;
export default patientSlice.reducer;
