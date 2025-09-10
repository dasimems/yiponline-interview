# YipOnline Interview App

This is a **React Native (Expo)** application built for managing products.  
It demonstrates modern React Native practices such as:

- State management with **Zustand + MMKV storage**  
- Form validation with **Joi + React Hook Form**  
- Mocked file uploads using **Expo FileSystem**  
- Styling with **TailwindCSS via NativeWind**  
- Optimized rendering using **FlashList**  

---

## Project Structure

```bash

├── App.tsx                # Entry point
├── app.json               # Expo config
├── package.json           # Dependencies
├── tailwind.config.js     # TailwindCSS setup
├── tsconfig.json          # TypeScript config
├── src/
│   ├── assets/            # Images & lottie files
│   ├── components/        # Reusable UI components
│   │   ├── shared/        # Shared building blocks
│   │   └── screens/       # Screen-specific components
│   ├── hooks/             # Custom React hooks
│   ├── navigation/        # Navigation wrappers
│   ├── screens/           # App screens (Add Product, Dashboard)
│   ├── stores/            # Zustand state management
│   ├── styles/            # Global styles
│   └── utils/             # Helper functions & constants

```

## 🛠 Features

- Add Products → Users can add a product with name, price, and image.
- Persisted Storage → Products are stored locally using Zustand + MMKV.
- Remove Products → Delete a product also removes the associated image file.
- Validation → Joi ensures product details (e.g. price > ₦10, name min length).
- UI/UX → TailwindCSS + NativeWind for styling, FlashList for performant lists.
  
## 📦 Tech Stack

- React Native (Expo)
- Zustand + MMKV for state management & persistence
- Joi for validation
- React Hook Form for form control
- Expo ImagePicker + FileSystem for mock image uploads
- FlashList for efficient list rendering
- NativeWind (TailwindCSS) for styling

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Running the app

```bash
npx expo prebuild
npx expo run:ios #or npx expo run:android (for android)
```
