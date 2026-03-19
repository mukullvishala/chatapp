import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
        apiKey: "AIzaSyBpmX4IAa3TSjgOySyEsfIUIoc_zZyJouo",
        authDomain: "my-vue-app-64fa3.firebaseapp.com",
        projectId: "my-vue-app-64fa3",
        storageBucket: "my-vue-app-64fa3.firebasestorage.app",
        messagingSenderId: "448636428034",
        appId: "1:448636428034:web:2e2792b58e369dcd966c1b",
        measurementId: "G-LGTYT6H641"
}; 

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth };