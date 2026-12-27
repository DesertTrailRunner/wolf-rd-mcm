// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import GalleryRoute from './components/GalleryRoute.vue'
import { galleryCategories } from './images'

import './styles.css'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: {
        name: 'area',
        params: { name: Object.keys(galleryCategories)[0] },
      },
    },
    {
      path: '/area/:name',
      name: 'area',
      component: GalleryRoute,
      props: true,
    },
  ],
})

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmJHDNJ8_n5xKS6hOoaEyte-wPg7GMdSI",
  authDomain: "wolf-rd-bay-village.firebaseapp.com",
  projectId: "wolf-rd-bay-village",
  storageBucket: "wolf-rd-bay-village.firebasestorage.app",
  messagingSenderId: "513323518282",
  appId: "1:513323518282:web:2e679f01783b639f9f59b3",
  measurementId: "G-LBDX7QTMSB"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const analytics = getAnalytics(firebaseApp);

createApp(App).use(router).mount('#app')
