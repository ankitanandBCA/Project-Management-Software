// Kanban Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load modules from localStorage
    loadModules();
    
    // Form submission handler
    document.getElementById('moduleForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addModule();
    });
    
    // Close modal when clicking outside
    document.getElementById('moduleModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModuleForm();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModuleForm();
        }
    });
});

// Modules arrays
let progressModules = [];
let completeModules = [];

// Load modules from localStorage
function loadModules() {
    const progressStored = localStorage.getItem('progressModules');
    const completeStored = localStorage.getItem('completeModules');
    
    if (progressStored) {
        progressModules = JSON.parse(progressStored);
    }
    
    if (completeStored) {
        completeModules = JSON.parse(completeStored);
    }
    
    renderModules();
}

// Save modules to localStorage
function saveModules() {
    localStorage.setItem('progressModules', JSON.stringify(progressModules));
    localStorage.setItem('completeModules', JSON.stringify(completeModules));
}

// Go to Dashboard
function goToDashboard() {
    window.location.href = 'UserDashBoard.html';
}

// Open Module Form
function openModuleForm() {
    const modal = document.getElementById('moduleModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form
    document.getElementById('moduleForm').reset();
}

// Close Module Form
function closeModuleForm() {
    const modal = document.getElementById('moduleModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('moduleForm').reset();
}
/*
// Add Module
function addModule() {
    const moduleId = document.getElementById('moduleId').value;
    const moduleRoll = document.getElementById('moduleRoll').value;
    const moduleName = document.getElementById('moduleName').value;
    
    // Check if module ID already exists in either table
    if (progressModules.some(module => module.moduleId === moduleId) || 
        completeModules.some(module => module.moduleId === moduleId)) {
        alert('A module with this ID already exists!');
        return;
    }
    
    // Create new module object
    const newModule = {
        id: progressModules.length + completeModules.length + 1,
        moduleId: moduleId,
        moduleRoll: moduleRoll,
        moduleName: moduleName,
        status: 'progress'
    };
    
    // Add to progress array
    progressModules.push(newModule);
    
    // Save to localStorage
    saveModules();
    
    // Render tables
    renderModules();
    
    // Close form
    closeModuleForm();
    
    // Show success message
    alert('Module added successfully!');
}

// Move to Complete
function moveToComplete(id) {
    const moduleIndex = progressModules.findIndex(m => m.id === id);
    if (moduleIndex === -1) {
        alert('Module not found!');
        return;
    }
    
    // Move module from progress to complete
    const module = progressModules.splice(moduleIndex, 1)[0];
    module.status = 'complete';
    completeModules.push(module);
    
    // Save to localStorage
    saveModules();
    
    // Render tables
    renderModules();
    
    // Show success message
    alert('Module moved to completed!');
}

// Reopen to Progress
function moveToProgress(id) {
    const moduleIndex = completeModules.findIndex(m => m.id === id);
    if (moduleIndex === -1) {
        alert('Module not found!');
        return;
    }
    
    // Move module from complete to progress
    const module = completeModules.splice(moduleIndex, 1)[0];
    module.status = 'progress';
    progressModules.push(module);
    
    // Save to localStorage
    saveModules();
    
    // Render tables
    renderModules();
    
    // Show success message
    alert('Module moved to progress!');
}

// Delete Module
function deleteModule(id, status) {
    if (confirm('Are you sure you want to delete this module?')) {
        if (status === 'progress') {
            progressModules = progressModules.filter(module => module.id !== id);
        } else {
            completeModules = completeModules.filter(module => module.id !== id);
        }
        
        saveModules();
        renderModules();
        alert('Module deleted successfully!');
    }
}

// Render Modules Tables
function renderModules() {
    const progressBody = document.getElementById('progressBody');
    const completeBody = document.getElementById('completeBody');
    const progressEmpty = document.getElementById('progressEmpty');
    const completeEmpty = document.getElementById('completeEmpty');
    const progressCount = document.getElementById('progressCount');
    const completeCount = document.getElementById('completeCount');
    
    // Clear existing rows
    progressBody.innerHTML = '';
    completeBody.innerHTML = '';
    
    // Update counts
    progressCount.textContent = `${progressModules.length} Module${progressModules.length !== 1 ? 's' : ''}`;
    completeCount.textContent = `${completeModules.length} Module${completeModules.length !== 1 ? 's' : ''}`;
    
    // Show/hide progress empty state
    if (progressModules.length === 0) {
        progressEmpty.style.display = 'block';
        document.getElementById('progressTable').style.display = 'none';
    } else {
        progressEmpty.style.display = 'none';
        document.getElementById('progressTable').style.display = 'table';
        
        // Add rows for progress modules
        progressModules.forEach(module => {
            const row = document.createElement('tr');
            row.setAttribute('data-id', module.id);
            row.innerHTML = `
                <td>${module.moduleId}</td>
                <td>${module.moduleRoll}</td>
                <td>${module.moduleName}</td>
                <td>
                    <button class="btn-complete" onclick="moveToComplete(${module.id})">
                        <i class="fas fa-check"></i> Complete
                    </button>
                    <button class="btn-delete" onclick="deleteModule(${module.id}, 'progress')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            progressBody.appendChild(row);
        });
    }
    
    // Show/hide complete empty state
    if (completeModules.length === 0) {
        completeEmpty.style.display = 'block';
        document.getElementById('completeTable').style.display = 'none';
    } else {
        completeEmpty.style.display = 'none';
        document.getElementById('completeTable').style.display = 'table';
        
        // Add rows for complete modules
        completeModules.forEach(module => {
            const row = document.createElement('tr');
            row.setAttribute('data-id', module.id);
            row.innerHTML = `
                <td>${module.moduleId}</td>
                <td>${module.moduleRoll}</td>
                <td>${module.moduleName}</td>
                <td>
                    <button class="btn-reopen" onclick="moveToProgress(${module.id})">
                        <i class="fas fa-undo"></i> Reopen
                    </button>
                    <button class="btn-delete" onclick="deleteModule(${module.id}, 'complete')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            completeBody.appendChild(row);
        });
    }
}

console.log('Kanban page loaded successfully!');
*/
const moduleForm = document.getElementById("moduleForm");

//==================== ADD / UPDATE ====================

moduleForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const module = {

        moduleId: document.getElementById("moduleId").value,
        moduleRoll: document.getElementById("moduleRoll").value,
        moduleName: document.getElementById("moduleName").value

    };

    const editId = moduleForm.getAttribute("data-edit-id");

    let response;

    try {

        if (editId) {

            response = await fetch(`http://localhost:8084/updateProgress/${editId}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(module)

            });

            alert("Module Updated Successfully");

        } else {

            response = await fetch("http://localhost:8084/progress", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(module)

            });

            alert("Module Added Successfully");

        }

        if (!response.ok) {

            throw new Error("Operation Failed");

        }

        moduleForm.reset();

        moduleForm.removeAttribute("data-edit-id");

        closeModuleForm();

        getAllProgress();

        getAllCompleted();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});


//==================== GET ALL PROGRESS ====================

async function getAllProgress() {

    const response = await fetch("http://localhost:8084/allProgress");

    const data = await response.json();

    const tbody = document.getElementById("progressBody");

    tbody.innerHTML = "";

    document.getElementById("progressCount").innerText =
        data.length + " Modules";

    data.forEach(module => {

        tbody.innerHTML += `

        <tr>

            <td>${module.moduleId}</td>

            <td>${module.moduleRoll}</td>

            <td>${module.moduleName}</td>

            <td>

                <button onclick="editModule(${module.id})">
                    Edit
                </button>

                <button onclick="deleteProgress(${module.id})">
                    Delete
                </button>

                <button onclick="moveToCompleted(${module.id})">
                    Complete
                </button>

            </td>

        </tr>

        `;

    });

}



//==================== GET BY ID ====================

async function editModule(id) {

    openModuleForm();

    const response = await fetch(`http://localhost:8084/progress/${id}`);

    const module = await response.json();

    document.getElementById("moduleId").value = module.moduleId;

    document.getElementById("moduleRoll").value = module.moduleRoll;

    document.getElementById("moduleName").value = module.moduleName;

    moduleForm.setAttribute("data-edit-id", id);

}



//==================== DELETE PROGRESS ====================

async function deleteProgress(id) {

    if (!confirm("Delete Module ?")) return;

    await fetch(`http://localhost:8084/deleteProgress/${id}`, {

        method: "DELETE"

    });

    getAllProgress();

}



//==================== MOVE TO COMPLETED ====================

async function moveToCompleted(id) {

    await fetch(`http://localhost:8084/moveToCompleted/${id}`, {

        method: "POST"

    });

    getAllProgress();

    getAllCompleted();

}



//==================== GET ALL COMPLETED ====================

async function getAllCompleted() {

    const response = await fetch("http://localhost:8084/allCompleted");

    const data = await response.json();

    const tbody = document.getElementById("completeBody");

    tbody.innerHTML = "";

    document.getElementById("completeCount").innerText =
        data.length + " Modules";

    data.forEach(module => {

        tbody.innerHTML += `

        <tr>

            <td>${module.moduleId}</td>

            <td>${module.moduleRoll}</td>

            <td>${module.moduleName}</td>

            <td>

                <button onclick="deleteCompleted(${module.id})">
                    Delete
                </button>

            </td>

        </tr>

        `;

    });

}



//==================== DELETE COMPLETED ====================

async function deleteCompleted(id) {

    if (!confirm("Delete Completed Module ?")) return;

    await fetch(`http://localhost:8084/deleteCompleted/${id}`, {

        method: "DELETE"

    });

    getAllCompleted();

}



//==================== PAGE LOAD ====================

window.onload = function () {

    getAllProgress();

    getAllCompleted();

};