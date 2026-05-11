import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

import {
  getStorage
} from "firebase/storage";

const firebaseConfig = {

  apiKey: "AIzaSyCdPIaUGBsCAa8HH1g9A259uCUXSspDI2M",

  authDomain: "animeweb-a2316.firebaseapp.com",

  projectId: "animeweb-a2316",

  storageBucket: "animeweb-a2316.firebasestorage.app",

  messagingSenderId: "591415419413",

  appId: "1:591415419413:web:5742bcb1648a9a5647a41c",
};

const app =
  initializeApp(firebaseConfig);

const Analytics = getAnalytics(app);

export const storage =
  getStorage(app);
