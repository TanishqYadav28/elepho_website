import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCWn6c8xyPyM6NzpsHXenu1a2E8hVUEqG0",
    authDomain: "elepho-admin.firebaseapp.com",
    projectId: "elepho-admin",
    storageBucket: "elepho-admin.firebasestorage.app",
    messagingSenderId: "434807989279",
    appId: "1:434807989279:web:951464cb2f68611823212a"
};
const passwordInput = document.getElementById("admin-password");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", function(){

    if(this.checked){
        passwordInput.type = "text";
    }else{
        passwordInput.type = "password";
    }

});

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async function(e){

    e.preventDefault();

    const email = document.getElementById("admin-email").value;

    const password = document.getElementById("admin-password").value;

    try{

        await signInWithEmailAndPassword(auth,email,password);

        alert("Welcome Admin");

        window.location.href="dashboard.html";

    }

    catch(error){

        alert(error.message);

    }

});