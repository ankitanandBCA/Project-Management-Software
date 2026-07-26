// ===============================
// Project Dashboard JavaScript
// ===============================

const modal = document.getElementById("projectModal");
const openBtn = document.getElementById("openProjectModal");
const closeBtn = document.getElementById("closeProjectModal");
const cancelBtn = document.getElementById("cancelProject");

const form = document.getElementById("projectForm");
const tbody = document.getElementById("projectTableBody");

let editIndex = -1;

// ===============================
// Load Data
// ===============================

let projects = JSON.parse(localStorage.getItem("projects")) || [];

displayProjects();

// ===============================
// Open Modal
// ===============================

openBtn.addEventListener("click", () => {

    modal.classList.add("active");
    form.reset();
    editIndex = -1;

});

// ===============================
// Close Modal
// ===============================

function closeModal() {

    modal.classList.remove("active");

}

closeBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);

window.addEventListener("click", function (e) {

    if (e.target == modal) {

        closeModal();

    }

});

// ===============================
// Save Project
// ===============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const id = document.getElementById("projectId").value;
    const projectName = document.getElementById("projectName").value;
    const builtFor = document.getElementById("builtFor").value;
    const status = document.getElementById("projectStatus").value;

    const project = {

        id,
        projectName,
        builtFor,
        status

    };

    if (editIndex == -1) {

        projects.push(project);

    } else {

        projects[editIndex] = project;

    }

    localStorage.setItem("projects", JSON.stringify(projects));

    displayProjects();

    closeModal();

});

// ===============================
// Display Table
// ===============================

function displayProjects() {

    tbody.innerHTML = "";

    projects.forEach((project, index) => {

        const row = `

<tr>

<td>${project.id}</td>

<td>${project.projectName}</td>

<td>${project.builtFor}</td>

<td>

<span class="${project.status=="Complete" ? "status-complete":"status-not"}">

${project.status}

</span>

</td>

<td>

<div class="action-btn">

<button class="edit-btn" onclick="editProject(${index})">

<i class="fas fa-edit"></i>

</button>

<button class="delete-btn" onclick="deleteProject(${index})">

<i class="fas fa-trash"></i>

</button>

</div>

</td>

</tr>

`;

        tbody.innerHTML += row;

    });

}

// ===============================
// Delete
// ===============================

function deleteProject(index) {

    if (confirm("Delete this Project?")) {

        projects.splice(index, 1);

        localStorage.setItem("projects", JSON.stringify(projects));

        displayProjects();

    }

}

// ===============================
// Edit
// ===============================

function editProject(index) {

    editIndex = index;

    const p = projects[index];

    document.getElementById("projectId").value = p.id;
    document.getElementById("projectName").value = p.projectName;
    document.getElementById("builtFor").value = p.builtFor;
    document.getElementById("projectStatus").value = p.status;

    modal.classList.add("active");

}

// ===============================
// Dummy User Table Data
// ===============================

const userData = [

{
name:"Ankit",
email:"ankit@gmail.com",
password:"123456",
roll:"101"
},

{
name:"Rahul",
email:"rahul@gmail.com",
password:"654321",
roll:"102"
},

{
name:"Amit",
email:"amit@gmail.com",
password:"987654",
roll:"103"
}

];

// ===============================
// Dummy Employee Table Data
// ===============================

const employeeData = [

{
name:"Neha",
email:"neha@gmail.com",
password:"111111",
roll:"201"
},

{
name:"Priya",
email:"priya@gmail.com",
password:"222222",
roll:"202"
},

{
name:"Rohan",
email:"rohan@gmail.com",
password:"333333",
roll:"203"
}

];

// ===============================
// Future API Ready
// ===============================

// fetch("http://localhost:8080/project/all")
// .then(res=>res.json())
// .then(data=>{
//      projects=data;
//      displayProjects();
// });


function updateDashboardCards() {

    let active = projects.length;

    let completed = projects.filter(p =>
        p.status === "Complete"
    ).length;

    let pending = projects.filter(p =>
        p.status === "Not Complete"
    ).length;

    document.getElementById("activeProjects").innerText = active;
    document.getElementById("completedProjects").innerText = completed;
    document.getElementById("pendingProjects").innerText = pending;

    document.getElementById("teamMembers").innerText =
        userData.length + employeeData.length;

}








const projectForm=document.getElementById("projectForm");

//================ ADD & UPDATE =================

projectForm.addEventListener("submit",async function(e){

    e.preventDefault();

    const project={

        projectId:document.getElementById("projectId").value,
        projectName:document.getElementById("projectName").value,
        builtFor:document.getElementById("builtFor").value,
        projectStatus:document.getElementById("projectStatus").value

    };

    const editId=projectForm.getAttribute("data-edit-id");

    let response;

    if(editId){

        response=await fetch(`http://localhost:8084/updateProject/${editId}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(project)

        });

        alert("Project Updated Successfully");

    }else{

        response=await fetch("http://localhost:8084/project",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(project)

        });

        alert("Project Added Successfully");

    }

    if(!response.ok){

        throw new Error("Operation Failed");

    }

    projectForm.reset();

    projectForm.removeAttribute("data-edit-id");

    closeProjectForm();

    getAllProjects();

});















