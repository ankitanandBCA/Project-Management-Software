// Project Deadline Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load deadlines from localStorage
    loadDeadlines();
    
    // Form submission handler
    document.getElementById('deadlineForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addDeadline();
    });
    
    // Close modal when clicking outside
    document.getElementById('deadlineModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeDeadlineForm();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDeadlineForm();
        }
    });
});

// Deadlines array
let deadlines = [];

// Load deadlines from localStorage
function loadDeadlines() {
    const stored = localStorage.getItem('projectDeadlines');
    if (stored) {
        deadlines = JSON.parse(stored);
    }
    renderDeadlines();
}

// Save deadlines to localStorage
function saveDeadlines() {
    localStorage.setItem('projectDeadlines', JSON.stringify(deadlines));
}

// Go to Dashboard
function goToDashboard() {
    window.location.href = 'dashboard.html';
}

// Open Deadline Form
function openDeadlineForm() {
    const modal = document.getElementById('deadlineModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form
    document.getElementById('deadlineForm').reset();
}

// Close Deadline Form
function closeDeadlineForm() {
    const modal = document.getElementById('deadlineModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('deadlineForm').reset();
}


/*

// Add Deadline
function addDeadline() {
    const deadlineId = document.getElementById('deadlineId').value;
    const moduleName = document.getElementById('moduleName').value;
    const deadlineDate = document.getElementById('deadlineDate').value;
    
    // Check if deadline ID already exists
    if (deadlines.some(deadline => deadline.deadlineId === deadlineId)) {
        alert('A deadline with this ID already exists!');
        return;
    }
    
    // Create new deadline object
    const newDeadline = {
        id: deadlines.length + 1,
        deadlineId: deadlineId,
        moduleName: moduleName,
        deadlineDate: deadlineDate
    };
    
    // Add to array
    deadlines.push(newDeadline);
    
    // Save to localStorage
    saveDeadlines();
    
    // Render table
    renderDeadlines();
    
    // Close form
    closeDeadlineForm();
    
    // Show success message
    alert('Deadline added successfully!');
}

// Delete Deadline
function deleteDeadline(id) {
    if (confirm('Are you sure you want to delete this deadline?')) {
        deadlines = deadlines.filter(deadline => deadline.id !== id);
        saveDeadlines();
        renderDeadlines();
        alert('Deadline deleted successfully!');
    }
}

// Get deadline status
function getDeadlineStatus(deadlineDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadline = new Date(deadlineDate);
    deadline.setHours(0, 0, 0, 0);
    
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
        return { status: 'Overdue', class: 'status-overdue' };
    } else if (diffDays <= 3) {
        return { status: 'Approaching', class: 'status-approaching' };
    } else {
        return { status: 'On Time', class: 'status-on-time' };
    }
}

// Render Deadlines Table
function renderDeadlines() {
    const tbody = document.getElementById('deadlineBody');
    const emptyState = document.getElementById('emptyState');
    const deadlineCount = document.getElementById('deadlineCount');
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    // Update deadline count
    deadlineCount.textContent = `${deadlines.length} Deadline${deadlines.length !== 1 ? 's' : ''}`;
    
    // Show/hide empty state
    if (deadlines.length === 0) {
        emptyState.style.display = 'block';
        document.getElementById('deadlineTable').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.getElementById('deadlineTable').style.display = 'table';
    
    // Add rows for each deadline
    deadlines.forEach(deadline => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', deadline.id);
        
        // Format date
        const formattedDate = new Date(deadline.deadlineDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Get status
        const statusInfo = getDeadlineStatus(deadline.deadlineDate);
        
        row.innerHTML = `
            <td>${deadline.deadlineId}</td>
            <td>${deadline.moduleName}</td>
            <td>${formattedDate}</td>
            <td>
                <span class="status-badge ${statusInfo.class}">${statusInfo.status}</span>
            </td>
            <td>
                <button class="btn-delete" onclick="deleteDeadline(${deadline.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

console.log('Project Deadline page loaded successfully!');

*/
const deadlineForm = document.getElementById("deadlineForm");


// ===============================
// ADD + UPDATE DEADLINE
// ===============================

deadlineForm.addEventListener("submit", async function(e){

    e.preventDefault();


    const deadline = {

        moduleName:
        document.getElementById("moduleName").value,


        deadlineDate:
        document.getElementById("deadlineDate").value,


        status:
        document.getElementById("status").value

    };


    const editId = deadlineForm.getAttribute("data-edit-id");


    try{


        let response;


        if(editId){


            // UPDATE

            response = await fetch(
                `http://localhost:8084/updateDeadline/${editId}`,
                {

                    method:"PUT",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify(deadline)

                }
            );


            alert("Deadline Updated Successfully");


        }
        else{


            // ADD

            response = await fetch(
                "http://localhost:8084/addDeadline",
                {

                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify(deadline)

                }
            );


            alert("Deadline Added Successfully");


        }



        if(!response.ok){

            throw new Error("Operation Failed");

        }



        deadlineForm.reset();


        deadlineForm.removeAttribute("data-edit-id");


        getAllDeadline();



    }
    catch(error){


        console.log(error);

        alert(error.message);


    }



});




// ===============================
// GET ALL DEADLINE
// ===============================


async function getAllDeadline(){


    try{


        const response = await fetch(
            "http://localhost:8084/allDeadline"
        );


        const data = await response.json();



        const tbody =
        document.getElementById("deadlineBody");



        const emptyState =
        document.getElementById("emptyState");



        tbody.innerHTML="";



        if(data.length===0){


            emptyState.style.display="block";

            return;

        }
        else{

            emptyState.style.display="none";

        }




        data.forEach(deadline=>{


            tbody.innerHTML += `


            <tr>


                <td>${deadline.id}</td>


                <td>${deadline.moduleName}</td>


                <td>${deadline.deadlineDate}</td>


                <td>${deadline.status}</td>



                <td>


                    <button onclick="editDeadline(${deadline.id})">

                    Edit

                    </button>



                    <button onclick="deleteDeadline(${deadline.id})">

                    Delete

                    </button>


                </td>



            </tr>



            `;



        });



    }
    catch(error){


        console.log(error);


    }


}



getAllDeadline();





// ===============================
// EDIT DEADLINE
// ===============================


async function editDeadline(id){


    try{


        const response = await fetch(

            `http://localhost:8084/deadline/${id}`

        );



        const data = await response.json();



        openDeadlineForm();




        document.getElementById("moduleName").value =
        data.moduleName;



        document.getElementById("deadlineDate").value =
        data.deadlineDate;



        document.getElementById("status").value =
        data.status;



        deadlineForm.setAttribute(
            "data-edit-id",
            id
        );



        document.querySelector("#deadlineModal h3").innerText =
        "Update Module Deadline";



        document.querySelector(
            "#deadlineForm button[type='submit']"
        ).innerText =
        "Update Deadline";




    }
    catch(error){


        console.log(error);


    }


}





// ===============================
// DELETE DEADLINE
// ===============================


async function deleteDeadline(id){



    if(!confirm("Are you sure you want to delete?")){

        return;

    }



    try{


        const response = await fetch(

            `http://localhost:8084/deleteDeadline/${id}`,

            {

                method:"DELETE"

            }

        );



        if(!response.ok){

            throw new Error("Delete Failed");

        }



        alert("Deadline Deleted Successfully");



        getAllDeadline();



    }
    catch(error){


        console.log(error);

        alert(error.message);


    }



}