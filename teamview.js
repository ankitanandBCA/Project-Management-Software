



// Go to Dashboard
function goToDashboard() {
    window.location.href = 'dashboard.html';
}

// Open Team Member Form
function openTeamMemberForm() {
    const modal = document.getElementById('teamMemberModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form and set to add mode
    document.getElementById('teamMemberForm').reset();
    document.getElementById('modalTitle').textContent = 'Add Team Member';
    document.getElementById('submitBtn').textContent = 'Add Member';
}



// Close Team Member Form
function closeTeamMemberForm() {
    const modal = document.getElementById('teamMemberModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form and clear edit ID
    document.getElementById('teamMemberForm').reset();
    document.getElementById('teamMemberForm').removeAttribute('data-edit-id');
    document.getElementById('modalTitle').textContent = 'Add Team Member';
    document.getElementById('submitBtn').textContent = 'Add Member';
}






// featch api
const form = document.getElementById("teamMemberForm");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const teamMember = {
        rollno: document.getElementById("rollno").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        section: document.getElementById("section").value,
        tl: document.getElementById("tl").value,
        role: document.getElementById("role").value
    };

    try {
        const response = await fetch("http://localhost:8084/AddTeam", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(teamMember)
        });

        if (response.ok) {
            const data = await response.json();

            alert("Team Member Added Successfully!");

            // Form Reset
            form.reset();

            // Close Popup (if using popup)
            closeTeamMemberForm();

            console.log(data);
        } else {
            const error = await response.text();
            alert("Failed : " + error);
        }

    } catch (error) {
        console.error(error);
        alert("Server Error!");
    }
});




// update
/*
async function updateTeamMember(id) {

      const teamMember = {
        rollno: document.getElementById("rollno").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        section: document.getElementById("section").value,
        tl: document.getElementById("tl").value,
        role: document.getElementById("role").value
    };

    try {

        const response = await fetch(`http://localhost:8083/update/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(teamMember)

        });

        if (!response.ok) {
            throw new Error("Update Failed");
        }

        const data = await response.json();

        alert("Updated Successfully");

        console.log(data);

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

}
*/
async function deleteTeamMember(id) {

    if (!confirm("Are you sure you want to delete?")) {
        return;
    }

    try {

        const response = await fetch(`http://localhost:8084/delete/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Delete Failed");
        }

        const message = await response.text();

        alert(message);

        // Reload Table
        getAllTeamMembers();

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

}

// get api


async function getAllTeamMembers() {

    try {

        const response = await fetch("http://localhost:8084/allTeam");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const tbody = document.getElementById("teamMembersBody");
        const emptyState = document.getElementById("emptyState");

        tbody.innerHTML = "";

        if (data.length === 0) {
            emptyState.style.display = "block";
            return;
        }

        emptyState.style.display = "none";

       data.forEach(member => {
    tbody.innerHTML += `
        <tr>
            <td>${member.id}</td>
            <td>${member.rollno}</td>
            <td>${member.name}</td>
            <td>${member.email}</td>
            <td>${member.section}</td>
            <td>${member.tl}</td>
            <td>${member.role}</td>
            <td>
                <button onclick="editMember(${member.id})">Edit</button>
                <button onclick="deleteTeamMember(${member.id})">Delete</button>
            </td>
        </tr>
    `;
});

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

}

getAllTeamMembers()



















async function editMember(id) {

    openTeamMemberForm();   // Modal open karega

    try {

        const response = await fetch(`http://localhost:8083/team/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch member");
        }

        const member = await response.json();

        document.getElementById("rollno").value = member.rollno;
        document.getElementById("name").value = member.name;
        document.getElementById("email").value = member.email;
        document.getElementById("section").value = member.section;
        document.getElementById("tl").value = member.tl;
        document.getElementById("role").value = member.role;

       document.getElementById("teamMemberForm")
        .setAttribute("data-edit-id", id);

        document.getElementById("modalTitle").innerText = "Update Team Member";
        document.getElementById("submitBtn").innerText = "Update";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}














form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const teamMember = {
        rollno: document.getElementById("rollno").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        section: document.getElementById("section").value,
        tl: document.getElementById("tl").value,
        role: document.getElementById("role").value
    };

    const editId = form.getAttribute("data-edit-id");

    let response;

    if (editId) {

        console.log("Updating ID:", editId);

        response = await fetch(`http://localhost:8083/update/${editId}`, {
            method: "PUT",   // Controller @PostMapping hai
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(teamMember)
        });

    } else {

        response = await fetch("http://localhost:8083/AddTeam", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(teamMember)
        });

    }

    if (!response.ok) {
        throw new Error("Operation Failed");
    }

    form.reset();
    form.removeAttribute("data-edit-id");
    closeTeamMemberForm();
    getAllTeamMembers();
});