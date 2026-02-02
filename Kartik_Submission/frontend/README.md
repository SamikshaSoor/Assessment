# 📱 Zenith Healthcare Mobile App

A premium, dual-role (Patient & Doctor) mobile application built with **React Native**, **Expo**, and **Redux Toolkit**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the root of `my-expo-app` (if not exists) and configure your backend URL:
```bash
# Replace with your machine's local IP address
EXPO_PUBLIC_BASE_URL=http://192.168.43.6:3000/api
```
> **Note:** Do NOT use `localhost` if running on a physical device. Use your machine's LAN IP.

### 3. Start the App
Start the Expo development server:
```bash
npx expo start -c
```
> The `-c` flag clears the cache, ensuring fresh environment variables are loaded.

### 4. Run on Device
- Download **Expo Go** app on your Android/iOS device.
- Scan the QR code displayed in the terminal.
- Make sure your phone and computer are on the **same WiFi network**.

---

## 🌟 Features

### 🏥 Patient Portal
- **Dashboard:** View upcoming appointments, vitals summary, and quick actions.
- **Appointments:** Book new appointments, view history, and filter by status.
- **Prescriptions:** Digital access to prescriptions from doctors.
- **Health Records:** Store and view medical documents (PDF/Images).
- **Vitals:** Track health metrics like Blood Pressure, Heart Rate.
- **Payments:** View transaction history and payment status.
- **Profile:** Manage personal details and settings.

### 👨‍⚕️ Doctor Portal
- **Dashboard:** Overview of daily appointments, earnings, and patient stats.
- **Patient Management:** List of assigned patients with search and filter.
- **Appointments:** Manage schedule, view patient details, and call patients.
- **Payments:** Track earnings and pending payments.
- **Notifications:** Real-time updates on bookings and check-ins.
- **Profile:** Manage doctor availability and professional details.

---

## 🛠️ Tech Stack

- **Framework:** React Native (Expo)
- **Styling:** NativeWind (TailwindCSS)
- **State Management:** Redux Toolkit
- **Navigation:** React Navigation (Stack)
- **Icons:** Lucide React Native
- **API Client:** Fetch API

---

## 📂 Project Structure

```
my-expo-app/
├── components/
│   ├── doctor/          # Doctor-specific components
│   ├── patient/         # Patient-specific components
│   └── shared/          # Shared UI (Navigation, Notifications)
├── store/
│   ├── slices/          # Redux slices (patient, doctor)
│   └── store.js         # Redux store configuration
├── assets/              # Images and icons
├── App.jsx              # Main entry point & Navigation
├── .env                 # API Configuration
└── package.json
```

---

## ⚠️ Troubleshooting

### App is stuck on "Loading"
- Ensure the backend server (`untitled folder`) is running: `npm start`.
- Ensure your phone and computer are on the **same WiFi**.
- Verify `EXPO_PUBLIC_BASE_URL` in `.env` matches your computer's IP.
- Restart Expo with `npx expo start -c`.

### Images not showing
- Ensure your internet connection is active (images are fetched from Unsplash/Pinterest).
- Check `seed.js` in backend for correct URLs.

### "Network Request Failed"
- Your phone cannot reach the backend. Check firewall settings or IP address.

---

## 📞 Support

For any issues, please check the Backend README for API status or contact the development team.

Happy Coding! 🚀
