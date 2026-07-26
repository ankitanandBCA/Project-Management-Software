// GitHub Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load GitHub profiles from localStorage
    loadGithubProfiles();
    
    // Form submission handler
    document.getElementById('githubForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addGithubProfile();
    });
    
    // Close modal when clicking outside
    document.getElementById('githubModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeGithubForm();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeGithubForm();
        }
    });
});

// GitHub profiles array
let githubProfiles = [];

// Load GitHub profiles from localStorage
function loadGithubProfiles() {
    const stored = localStorage.getItem('githubProfiles');
    if (stored) {
        githubProfiles = JSON.parse(stored);
    }
    renderGithubProfiles();
}

// Save GitHub profiles to localStorage
function saveGithubProfiles() {
    localStorage.setItem('githubProfiles', JSON.stringify(githubProfiles));
}

// Go to Dashboard
function goToDashboard() {
    window.location.href = 'UserDashboard.html';
}

// Open GitHub Form
function openGithubForm() {
    const modal = document.getElementById('githubModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form
    document.getElementById('githubForm').reset();
}

// Close GitHub Form
function closeGithubForm() {
    const modal = document.getElementById('githubModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('githubForm').reset();
}

/*

// Add GitHub Profile
function addGithubProfile() {
    const githubId = document.getElementById('githubId').value;
    const githubName = document.getElementById('githubName').value;
    const githubRoll = document.getElementById('githubRoll').value;
    const githubLink = document.getElementById('githubLink').value;
    
    // Check if ID already exists
    if (githubProfiles.some(profile => profile.githubId === githubId)) {
        alert('A profile with this ID already exists!');
        return;
    }
    
    // Create new GitHub profile object
    const newProfile = {
        id: githubProfiles.length + 1,
        githubId: githubId,
        githubName: githubName,
        githubRoll: githubRoll,
        githubLink: githubLink
    };
    
    // Add to array
    githubProfiles.push(newProfile);
    
    // Save to localStorage
    saveGithubProfiles();
    
    // Render table
    renderGithubProfiles();
    
    // Close form
    closeGithubForm();
    
    // Show success message
    alert('GitHub profile added successfully!');
}

// Delete GitHub Profile
function deleteGithubProfile(id) {
    if (confirm('Are you sure you want to delete this GitHub profile?')) {
        githubProfiles = githubProfiles.filter(profile => profile.id !== id);
        saveGithubProfiles();
        renderGithubProfiles();
        alert('GitHub profile deleted successfully!');
    }
}

// Visit GitHub Link
function visitGithubLink(link) {
    window.open(link, '_blank');
}

// Render GitHub Profiles Table
function renderGithubProfiles() {
    const tbody = document.getElementById('githubBody');
    const emptyState = document.getElementById('emptyState');
    const githubCount = document.getElementById('githubCount');
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    // Update profile count
    githubCount.textContent = `${githubProfiles.length} Profile${githubProfiles.length !== 1 ? 's' : ''}`;
    
    // Show/hide empty state
    if (githubProfiles.length === 0) {
        emptyState.style.display = 'block';
        document.getElementById('githubTable').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.getElementById('githubTable').style.display = 'table';
    
    // Add rows for each GitHub profile
    githubProfiles.forEach(profile => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', profile.id);
        row.innerHTML = `
            <td>${profile.githubId}</td>
            <td>${profile.githubName}</td>
            <td>${profile.githubRoll}</td>
            <td>
                <a href="#" class="github-link" onclick="visitGithubLink('${profile.githubLink}'); return false;">
                    <i class="fab fa-github"></i> ${profile.githubLink}
                </a>
            </td>
            <td>
                <button class="btn-visit" onclick="visitGithubLink('${profile.githubLink}')" title="Visit GitHub">
                    <i class="fas fa-external-link-alt"></i>
                </button>
                <button class="btn-delete" onclick="deleteGithubProfile(${profile.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

console.log('GitHub page loaded successfully!');
*/

// add
const githubForm = document.getElementById("githubForm");

githubForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const github = {

        githubId: document.getElementById("githubId").value,
        githubName: document.getElementById("githubName").value,
        githubRoll: document.getElementById("githubRoll").value,
        githubLink: document.getElementById("githubLink").value

    };

    const editId = githubForm.getAttribute("data-edit-id");

    let response;

    if(editId){

        response = await fetch(`http://localhost:8084/updateGithub/${editId}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(github)

        });

        alert("Github Updated Successfully");

    }else{

        response = await fetch("http://localhost:8084/github",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(github)

        });

        alert("Github Added Successfully");

    }

    githubForm.reset();

    githubForm.removeAttribute("data-edit-id");

    closeGithubForm();

    getAllGithub();

});


// get
async function getAllGithub(){

    const response=await fetch("http://localhost:8084/allGithub");

    const data=await response.json();

    const tbody=document.getElementById("githubBody");

    tbody.innerHTML="";

    data.forEach(github=>{

        tbody.innerHTML+=`

        <tr>

        <td>${github.id}</td>

        <td>${github.githubName}</td>

        <td>${github.githubRoll}</td>

        <td>
        <a href="${github.githubLink}" target="_blank">
        ${github.githubLink}
        </a>
        </td>

        <td>

        <button onclick="editGithub(${github.id})">Edit</button>

        <button onclick="deleteGithub(${github.id})">Delete</button>

        </td>

        </tr>

        `;

    });

}

// update
async function editGithub(id){

    openGithubForm();

    const response=await fetch(`http://localhost:8084/github/${id}`);

    const github=await response.json();

    document.getElementById("githubId").value=github.githubId;
    document.getElementById("githubName").value=github.githubName;
    document.getElementById("githubRoll").value=github.githubRoll;
    document.getElementById("githubLink").value=github.githubLink;

    githubForm.setAttribute("data-edit-id",id);

}

// delete
async function deleteGithub(id){

    if(confirm("Delete Github Profile?")){

        await fetch(`http://localhost:8084/deleteGithub/${id}`,{

            method:"DELETE"

        });

        getAllGithub();

    }

}

// page load
window.onload=function(){

    getAllGithub();

}