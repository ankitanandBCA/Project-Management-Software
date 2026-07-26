// Assign Task Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load assigned tasks from localStorage
    loadAssignedTasks();
    
    // Form submission handler
    document.getElementById('assignTaskForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const isEdit = document.getElementById('submitBtn').textContent === 'Update Task';
        if (isEdit) {
            updateAssignedTask();
        } else {
            addAssignedTask();
        }
    });
    
    // Close modal when clicking outside
    document.getElementById('assignTaskModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeAssignTaskForm();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAssignTaskForm();
        }
    });
});

// Assigned tasks array
let assignedTasks = [];

// Load assigned tasks from localStorage
function loadAssignedTasks() {
    const stored = localStorage.getItem('assignedTasks');
    if (stored) {
        assignedTasks = JSON.parse(stored);
    }
    renderAssignedTasks();
}

// Save assigned tasks to localStorage
function saveAssignedTasks() {
    localStorage.setItem('assignedTasks', JSON.stringify(assignedTasks));
}

// Go to Dashboard
function goToDashboard() {
    window.location.href = 'dashboard.html';
}

// Open Assign Task Form
function openAssignTaskForm() {
    const modal = document.getElementById('assignTaskModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form and set to add mode
    document.getElementById('assignTaskForm').reset();
    document.getElementById('modalTitle').textContent = 'Add Assign Task';
    document.getElementById('submitBtn').textContent = 'Assign Task';
}

// Edit Assigned Task
function editAssignedTask(id) {
    const task = assignedTasks.find(t => t.id === id);
    if (!task) return;
    
    const modal = document.getElementById('assignTaskModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Set to edit mode and populate form
    document.getElementById('modalTitle').textContent = 'Edit Assign Task';
    document.getElementById('submitBtn').textContent = 'Update Task';
    document.getElementById('taskId').value = task.taskId;
    document.getElementById('taskRoll').value = task.taskRoll;
    document.getElementById('taskName').value = task.taskName;
    document.getElementById('taskDescription').value = task.taskDescription;
    
    // Store the ID being edited
    document.getElementById('assignTaskForm').setAttribute('data-edit-id', id);
}

// Close Assign Task Form
function closeAssignTaskForm() {
    const modal = document.getElementById('assignTaskModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form and clear edit ID
    document.getElementById('assignTaskForm').reset();
    document.getElementById('assignTaskForm').removeAttribute('data-edit-id');
    document.getElementById('modalTitle').textContent = 'Add Assign Task';
    document.getElementById('submitBtn').textContent = 'Assign Task';
}
/*
// Add Assigned Task
function addAssignedTask() {
    const taskId = document.getElementById('taskId').value;
    const taskRoll = document.getElementById('taskRoll').value;
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    
    // Check if task ID already exists
    if (assignedTasks.some(task => task.taskId === taskId)) {
        alert('A task with this ID already exists!');
        return;
    }
    
    // Create new assigned task object
    const newTask = {
        id: assignedTasks.length + 1,
        taskId: taskId,
        taskRoll: taskRoll,
        taskName: taskName,
        taskDescription: taskDescription
    };
    
    // Add to array
    assignedTasks.push(newTask);
    
    // Save to localStorage
    saveAssignedTasks();
    
    // Render table
    renderAssignedTasks();
    
    // Close form
    closeAssignTaskForm();
    
    // Show success message
    alert('Task assigned successfully!');
}

// Update Assigned Task
function updateAssignedTask() {
    const editId = parseInt(document.getElementById('assignTaskForm').getAttribute('data-edit-id'));
    const taskId = document.getElementById('taskId').value;
    const taskRoll = document.getElementById('taskRoll').value;
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    
    // Find the task to update
    const taskIndex = assignedTasks.findIndex(t => t.id === editId);
    if (taskIndex === -1) {
        alert('Assigned task not found!');
        return;
    }
    
    // Check if task ID already exists (excluding current task)
    if (assignedTasks.some(task => task.taskId === taskId && task.id !== editId)) {
        alert('A task with this ID already exists!');
        return;
    }
    
    // Update the task
    assignedTasks[taskIndex] = {
        ...assignedTasks[taskIndex],
        taskId: taskId,
        taskRoll: taskRoll,
        taskName: taskName,
        taskDescription: taskDescription
    };
    
    // Save to localStorage
    saveAssignedTasks();
    
    // Render table
    renderAssignedTasks();
    
    // Close form
    closeAssignTaskForm();
    
    // Show success message
    alert('Assigned task updated successfully!');
}

// Delete Assigned Task
function deleteAssignedTask(id) {
    if (confirm('Are you sure you want to delete this assigned task?')) {
        assignedTasks = assignedTasks.filter(task => task.id !== id);
        saveAssignedTasks();
        renderAssignedTasks();
        alert('Assigned task deleted successfully!');
    }
}

// Render Assigned Tasks Table
function renderAssignedTasks() {
    const tbody = document.getElementById('assignedTasksBody');
    const emptyState = document.getElementById('emptyState');
    const taskCount = document.getElementById('taskCount');
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    // Update task count
    taskCount.textContent = `${assignedTasks.length} Task${assignedTasks.length !== 1 ? 's' : ''}`;
    
    // Show/hide empty state
    if (assignedTasks.length === 0) {
        emptyState.style.display = 'block';
        document.getElementById('assignedTasksTable').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.getElementById('assignedTasksTable').style.display = 'table';
    
    // Add rows for each assigned task
    assignedTasks.forEach(task => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', task.id);
        row.innerHTML = `
            <td>${task.taskId}</td>
            <td>${task.taskRoll}</td>
            <td>${task.taskName}</td>
            <td>${task.taskDescription}</td>
            <td>
                <button class="btn-edit" onclick="editAssignedTask(${task.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" onclick="deleteAssignedTask(${task.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

console.log('Assign Task page loaded successfully!');
*/















const form = document.getElementById("assignTaskForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const task = {

        taskId: document.getElementById("taskId").value,
        taskRoll: document.getElementById("taskRoll").value,
        taskName: document.getElementById("taskName").value,
        taskDescription: document.getElementById("taskDescription").value

    };

    const response = await fetch("http://localhost:8084/assignTask",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(task)

    });

    if(response.ok){

        alert("Task Assigned Successfully");

        form.reset();

        getAllTasks();

    }

});





















// get

async function getAllTasks(){

    const response=await fetch("http://localhost:8084/allTask");

    const data=await response.json();

    const tbody=document.getElementById("assignedTasksBody");

    tbody.innerHTML="";

    data.forEach(task=>{

        tbody.innerHTML+=`

        <tr>

        <td>${task.id}</td>

        <td>${task.taskRoll}</td>

        <td>${task.taskName}</td>

        <td>${task.taskDescription}</td>

        <td>

        <button onclick="editTask(${task.id})">Edit</button>

        <button onclick="deleteTask(${task.id})">Delete</button>

        </td>

        </tr>

        `;

    });

}

getAllTasks();

// task edit
async function editTask(id) {

    try {

        const response = await fetch(`http://localhost:8084/task/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch task");
        }

        const task = await response.json();

        openAssignTaskForm();

        document.getElementById("taskId").value = task.taskId;
        document.getElementById("taskRoll").value = task.taskRoll;
        document.getElementById("taskName").value = task.taskName;
        document.getElementById("taskDescription").value = task.taskDescription;

        document.getElementById("assignTaskForm")
                .setAttribute("data-edit-id", id);

        document.getElementById("submitBtn").innerText = "Update Task";
        document.getElementById("modalTitle").innerText = "Update Task";

    } catch (error) {

        console.error(error);
        alert(error.message);

    }
}




async function deleteTask(id) {

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`http://localhost:8084/taskDelete/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Delete Failed");
        }

        const message = await response.text();

        alert(message);

        getAllTasks();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

}