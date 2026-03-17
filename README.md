# QuoteSpace ✦

A clean, minimal **daily motivational quote app** built with React Native CLI (Android).

## ✨ Features

- Fetch random motivational quotes from ZenQuotes API
- Animated quote transitions with gradient backgrounds
- Save favorite quotes locally with AsyncStorage
- Share quotes directly from the app
- Clean bottom tab navigation

## 📸 Screenshots
![WhatsApp Image 2026-03-17 at 11 06 22 PM (2)](https://github.com/user-attachments/assets/4eceee43-2b69-437e-91ec-a4a84e0c1183)
![WhatsApp Image 2026-03-17 at 11 06 22 PM (1)](https://github.com/user-attachments/assets/debe6c62-5928-4aed-b594-a56cd505f2e7)

| ![Home](./assets/screenshots/home.png) | ![Favorites](./assets/screenshots/favorites.png) |

## 🛠 Tech Stack

- React Native CLI 0.75+
- React Navigation (Bottom Tabs)
- AsyncStorage
- react-native-linear-gradient
- ZenQuotes Public API

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- Android Studio + Android SDK
- React Native CLI environment set up

### Installation
```bash
git clone https://github.com/MuhammadAwais053/QuoteSpace.git
cd QuoteSpace
npm install
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

## 📁 Project Structure
```
src/
├── constants/      # Colors and gradients
├── navigation/     # Bottom tab navigator
├── screens/        # HomeScreen, FavoritesScreen
├── components/     # QuoteCard, EmptyState
├── services/       # API calls
└── storage/        # AsyncStorage helpers
```

## 🌐 API

This app uses [ZenQuotes](https://zenquotes.io/) — a free public API, no key required.

## 👤 Author

**Muhammad Awais**
- GitHub: [@MuhammadAwais053](https://github.com/MuhammadAwais053)
