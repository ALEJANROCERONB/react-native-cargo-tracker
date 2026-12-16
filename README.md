# React Native Cargo Tracker 🚛

A mobile app for real-time cargo shipment tracking, built with React Native and Expo. Inspired by real-world logistics platforms.

## Features

- 📦 Shipment listing with status badges (pending / in-transit / delivered)
- 📍 Live GPS tracking via WebSockets
- 🗺️ Interactive map with route history (Google Maps)
- 👨‍✈️ Driver contact and shipment timeline
- 🔔 Push notifications (Expo Notifications + Firebase)

## Tech Stack

- **React Native** (Expo)
- **TypeScript**
- **React Navigation** (Stack Navigator)
- **react-native-maps** (Google Maps)
- **Socket.IO** (real-time location updates)
- **Axios** (REST API)
- **Firebase** (push notifications)

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with the Expo Go app or run on a simulator.

## Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx       # Shipment list
│   ├── MapScreen.tsx        # Live GPS tracking
│   └── ShipmentDetailScreen.tsx
├── components/
└── services/
    └── api.ts
```

## Environment Variables

Create a `.env` file:

```
EXPO_PUBLIC_API_URL=http://your-backend-url
```
