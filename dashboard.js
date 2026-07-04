import { db, app } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

import {
    getAuth,
    signOut
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

const auth = getAuth(app);
import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "admin.html";

    }

});

const table = document.getElementById("leadTable");

let total = 0;
let pending = 0;
let contacted = 0;
let completed = 0;

let leads = [];
const searchBar = document.getElementById("searchBar");

async function loadLeads() {

    total = 0;
    pending = 0;
    contacted = 0;
    completed = 0;

    leads = [];

    table.innerHTML = "";

    try {

        const querySnapshot = await getDocs(collection(db, "leads"));

        querySnapshot.forEach((document) => {

            const lead = {
                id: document.id,
                ...document.data()
            };

            leads.push(lead);

            total++;

            if (lead.status === "Pending") pending++;
            if (lead.status === "Contacted") contacted++;
            if (lead.status === "Completed") completed++;

            const date = lead.createdAt
                ? lead.createdAt.toDate().toLocaleDateString()
                : "N/A";

            table.innerHTML += `
                <tr>
                    <td>${lead.name}</td>
                    <td>${lead.email}</td>
                    <td>${lead.phone}</td>
                    <td>${lead.business}</td>

                    <td>
                        <span class="status ${lead.status.toLowerCase()}">
                            ${lead.status}
                        </span>
                    </td>

                    <td>${date}</td>

                    <td>
                        <button
                            class="view-btn"
                            data-id="${lead.id}">
                            View
                        </button>
                    </td>

                </tr>
            `;

        });

        document.getElementById("totalLeads").textContent = total;
        document.getElementById("pendingLeads").textContent = pending;
        document.getElementById("contactedLeads").textContent = contacted;
        document.getElementById("completedLeads").textContent = completed;

    }
    catch (error) {

        console.error(error);

    }

}

loadLeads();

/* -----------------------------
   VIEW LEAD
------------------------------*/

document.addEventListener("click", function (e) {

    if (!e.target.classList.contains("view-btn")) return;

    const id = e.target.dataset.id;

    const lead = leads.find(item => item.id === id);

    if (!lead) return;

    document.getElementById("leadModal").style.display = "flex";

    document.getElementById("leadId").value = lead.id;

    document.getElementById("modalName").textContent = lead.name;

    document.getElementById("modalEmail").textContent = lead.email;

    document.getElementById("modalPhone").textContent = lead.phone;

    document.getElementById("modalBusiness").textContent = lead.business;

    document.getElementById("modalMessage").value = lead.message || "";

    document.getElementById("modalStatus").value = lead.status;

});

/* -----------------------------
   CLOSE POPUP
------------------------------*/

document.querySelector(".close-btn").addEventListener("click", function () {

    document.getElementById("leadModal").style.display = "none";

});

window.addEventListener("click", function (e) {

    const modal = document.getElementById("leadModal");

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

/* -----------------------------
   SAVE STATUS
------------------------------*/

document.getElementById("saveBtn").addEventListener("click", async function () {

    try {

        const id = document.getElementById("leadId").value;

        const status = document.getElementById("modalStatus").value;

        await updateDoc(doc(db, "leads", id), {

            status: status

        });

        showToast("Status Updated Successfully", "success");

        document.getElementById("leadModal").style.display = "none";

        loadLeads();

    }

    catch (error) {

        console.error(error);

        showToast("Failed to update status", "error");

    }

});
/* -----------------------------
   DELETE LEAD
------------------------------*/

document.getElementById("deleteBtn").addEventListener("click", async function () {

    const confirmDelete = confirm("Are you sure you want to delete this lead?");

    if (!confirmDelete) return;

    try {

        const id = document.getElementById("leadId").value;

        await deleteDoc(doc(db, "leads", id));

       showToast("Lead Deleted Successfully", "success");

        document.getElementById("leadModal").style.display = "none";

        loadLeads();

    }

    catch (error) {

        console.error(error);

        alert("Failed to delete lead.");

    }

});
/* -----------------------------
   SEARCH LEADS
------------------------------*/

searchBar.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const rows = document.querySelectorAll("#leadTable tr");

    rows.forEach((row) => {

        const text = row.textContent.toLowerCase();

        if (text.includes(value)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});
/* -----------------------------
   LOGOUT
------------------------------*/

document.getElementById("logoutBtn").addEventListener("click", async function () {

    const confirmLogout = confirm("Do you want to logout?");

    if (!confirmLogout) return;

    try {

        await signOut(auth);

        alert("Logged Out Successfully");

        window.location.href = "admin.html";

    }

    catch (error) {

        console.error(error);

       showToast("Logout Failed", "error");

    }

});
