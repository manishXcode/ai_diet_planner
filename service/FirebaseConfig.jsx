// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { Platform } from "react-native";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { ReactNativeAsyncStorage } from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: "ai-diet-planner-expo.firebaseapp.com",
  projectId: "ai-diet-planner-expo",
  storageBucket: "ai-diet-planner-expo.firebasestorage.app",
  messagingSenderId: "383415958710",
  appId: "1:383415958710:web:213b389f01a10299b17a17",
  measurementId: "G-1RECEGKPHG"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const auth = Platform.OS === 'web' ? getAuth(app) : initializeAuth(app,{
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
})