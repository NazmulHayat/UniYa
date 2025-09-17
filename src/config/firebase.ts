import { initializeApp } from '@react-native-firebase/app';
import { getAuth } from '@react-native-firebase/auth';
import { getFirestore } from '@react-native-firebase/firestore';
import { getStorage } from '@react-native-firebase/storage';
import { getMessaging } from '@react-native-firebase/messaging';
import { getAnalytics } from '@react-native-firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || 'AIzaSyDwS7L1BNXIsTV9pqrB_cWn_OzqDonJvuQ',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'uniya-e7796.firebaseapp.com',
  projectId: process.env.FIREBASE_PROJECT_ID || 'uniya-e7796',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'uniya-e7796.firebasestorage.app',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '791836823426',
  appId: process.env.FIREBASE_APP_ID || '1:791836823426:web:798dafc3a885da2497c99b',
  measurementId: process.env.FIREBASE_MEASUREMENT_ID || 'G-CVGFE70823'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const messaging = getMessaging(app);
export const analytics = getAnalytics(app);

export default app; 