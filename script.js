import { db } from "./firebase.js";
import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

/* ===========================
      CONTACT FORM
=========================== */

const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const formData = {

            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            business: document.getElementById("business").value,
            message: document.getElementById("message").value

        };

        try {

            // Save Lead to Firestore
            await addDoc(collection(db, "leads"), {

                ...formData,
                status: "Pending",
                createdAt: serverTimestamp()

            });

            // Send Email to Elepho
            await emailjs.send(
                "service_y8qqi18",
                "template_svll6hm",
                formData
            );

            // Send Auto Reply to Customer
            await emailjs.send(
                "service_y8qqi18",
                "template_r1iczvl",
                {
                    name: formData.name,
                    email: formData.email
                }
            );

            alert("✅ Your enquiry has been submitted successfully.");

            form.reset();

        } catch (error) {

            console.error("Error:", error);

            alert("❌ Something went wrong. Please try again.");

        }

    });

}

/* ===========================
      MOBILE MENU
=========================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        // Change icon
        if (navMenu.classList.contains("active")) {
            menuToggle.innerHTML = "✖";
        } else {
            menuToggle.innerHTML = "☰";
        }

    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll("#navMenu a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuToggle.innerHTML = "☰";

        });

    });

}