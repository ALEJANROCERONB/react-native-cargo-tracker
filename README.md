<div align="center">

# 📦 Cargo Tracker — React Native

**Real-time shipment tracking mobile app built with Expo & React Native**

[![React Native](https://img.shields.io/badge/React_Native-0.73-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev)
[![Expo](https://img.shields.io/badge/Expo-50-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.6-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io)

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----------------------------------------------------" />

</div>

## ✨ Features

- 🗺️ **Live GPS map** — real-time vehicle position with react-native-maps
- ⚡ **WebSocket updates** — Socket.IO for instant location push without polling
- 📋 **Shipment list** — status badges (Pending / In Transit / Delivered / Cancelled)
- 📱 **Cross-platform** — iOS & Android from a single codebase
- 🔄 **Pull-to-refresh** — manual sync on the shipment list
- 📞 **Driver contact** — tap to call directly from the detail screen

## 📸 Screens

| Home | Live Map | Detail |
|------|----------|--------|
| Shipment list with status filters | GPS tracking with animated marker | Timeline, driver info & contact |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo (SDK 50) |
| Language | TypeScript |
| Navigation | React Navigation v6 (Stack) |
| Maps | react-native-maps |
| Real-time | Socket.IO Client |
| HTTP | Axios |
| State | React Hooks |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Copy env
cp .env.example .env
# → Set EXPO_PUBLIC_API_URL and EXPO_PUBLIC_SOCKET_URL

# Start dev server
npx expo start

# Run on device
npx expo run:android
npx expo run:ios
```

## 📁 Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx        # Shipment list
│   ├── MapScreen.tsx         # Live GPS map
│   └── ShipmentDetailScreen.tsx
└── services/
    └── api.ts                # Axios client
```

## 🔌 API Integration

The app connects to the [node-express-api](https://github.com/ALEJANROCERONB/node-express-api) backend for REST endpoints and Socket.IO events.

| Event | Direction | Description |
|-------|-----------|-------------|
| `track_shipment` | Client → Server | Subscribe to a shipment |
| `location_update` | Server → Client | GPS coordinates push |

---

<div align="center">
Made with ❤️ by <a href="https://alejandrocerondev.com">Alejandro Cerón</a>
</div>
