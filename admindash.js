
// ================= GET ALL =================

async function getAllUsers() {

    const response = await fetch("http://localhost:8084/Allusersinfo");

    const data = await response.json();

    const tbody = document.getElementById("UserRegTablesData");

    tbody.innerHTML = "";

    data.forEach(user => {

        tbody.innerHTML += `

        <tr>

        <td>${user.id}</td>

        <td>${user.name}</td>

        <td>${user.email}</td>

        <td>${user.password}</td>

        <td>${user.rollno}</td>

        <td>${user.teamleader}</td>

        <td>

            <button onclick="editUser(${user.id})">Edit</button>

            <button onclick="deleteUser(${user.id})">Delete</button>

        </td>

        </tr>

        `;

    });

    getTotalUsers();

}

getAllUsers();


// ================= GET BY ID =================

async function editUser(id) {

    const response = await fetch(`http://localhost:8084/users/${id}`);

    const user = await response.json();

    document.getElementById("fullName").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("Password").value = user.password;
    document.getElementById("roll").value = user.rollno;
    document.getElementById("teamLeader").value = user.teamleader;

    document.getElementById("registerForm")
        .setAttribute("data-edit-id", id);

}


// ================= DELETE =================

async function deleteUser(id) {

    if (confirm("Delete User?")) {

        await fetch(`http://localhost:8084/users/${id}`, {

            method: "DELETE"

        });

        getAllUsers();

    }

}


// ================= TOTAL USERS =================

async function getTotalUsers() {

    const response = await fetch("http://localhost:8084/users/count");

    const total = await response.text();

    document.getElementById("totalUsers").innerText = total;

}










async function getTotalTeamMembers() {

    try {

        const response = await fetch("http://localhost:8084/users/count");

        if (!response.ok) {
            throw new Error("Failed to fetch total members");
        }

        const total = await response.text();

        document.getElementById("memberCount").innerText = `${total} Members`;

    } catch (error) {

        console.error(error);

    }
}

// Page Load
getTotalTeamMembers();










async function getPendingTaskCount() {

    try {

        const response = await fetch("http://localhost:8084/progress/count");

        const total = await response.text();

        document.getElementById("pendingTaskCount").innerText = total;

    } catch (error) {

        console.error(error);

    }

}


async function getCompletedTaskCount() {

    try {

        const response = await fetch("http://localhost:8084/completed/count");

        const total = await response.text();

        document.getElementById("completedTaskCount").innerText = total;

    } catch (error) {

        console.error(error);

    }

}


getCompletedTaskCount();
getPendingTaskCount();




async function getTotalProjects() {

    try {

        const response = await fetch("http://localhost:8084/project/count");

        const count = await response.json();

        document.getElementById("totalProjectCount").innerText = count;

    } catch (error) {

        console.error("Project Count Error:", error);

    }

}

window.onload=function(){
getTotalProjects();
}
