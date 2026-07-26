// Report Issues Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load report issues from localStorage
    loadReportIssues();
    
    // Form submission handler
    document.getElementById('reportForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addReportIssue();
    });
    
    // Close modal when clicking outside
    document.getElementById('reportModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeReportForm();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeReportForm();
        }
    });
});

// Report issues array
let reportIssues = [];

// Load report issues from localStorage
function loadReportIssues() {
    const stored = localStorage.getItem('reportIssues');
    if (stored) {
        reportIssues = JSON.parse(stored);
    }
    renderReportIssues();
}

// Save report issues to localStorage
function saveReportIssues() {
    localStorage.setItem('reportIssues', JSON.stringify(reportIssues));
}

// Go to Dashboard
function goToDashboard() {
    window.location.href = 'UserDashboard.html';
}

// Open Report Form
function openReportForm() {
    const modal = document.getElementById('reportModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form
    document.getElementById('reportForm').reset();
}

// Close Report Form
function closeReportForm() {
    const modal = document.getElementById('reportModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('reportForm').reset();
}
/*
// Add Report Issue
function addReportIssue() {
    const reportId = document.getElementById('reportId').value;
    const reportRoll = document.getElementById('reportRoll').value;
    const issueName = document.getElementById('issueName').value;
    const fileInput = document.getElementById('issueFile');
    
    // Check if report ID already exists
    if (reportIssues.some(issue => issue.reportId === reportId)) {
        alert('A report with this ID already exists!');
        return;
    }
    
    // Get file name
    let fileName = 'No file';
    if (fileInput.files.length > 0) {
        fileName = fileInput.files[0].name;
    }
    
    // Create new report issue object
    const newIssue = {
        id: reportIssues.length + 1,
        reportId: reportId,
        reportRoll: reportRoll,
        issueName: issueName,
        fileName: fileName
    };
    
    // Add to array
    reportIssues.push(newIssue);
    
    // Save to localStorage
    saveReportIssues();
    
    // Render table
    renderReportIssues();
    
    // Close form
    closeReportForm();
    
    // Show success message
    alert('Report issue created successfully!');
}

// Delete Report Issue
function deleteReportIssue(id) {
    if (confirm('Are you sure you want to delete this report issue?')) {
        reportIssues = reportIssues.filter(issue => issue.id !== id);
        saveReportIssues();
        renderReportIssues();
        alert('Report issue deleted successfully!');
    }
}

// Open File
function openFile(fileName) {
    if (fileName === 'No file') {
        alert('No file attached to this report.');
        return;
    }
    
    // In a real application, this would open the actual file
    // For demo purposes, we'll show an alert
    alert(`Opening file: ${fileName}\n\nIn a real application, this would open the actual file from your server or cloud storage.`);
    
    // Example of how you might implement this in a real application:
    // window.open(`/uploads/${fileName}`, '_blank');
    // or
    // window.location.href = `/download/${fileName}`;
}

// Render Report Issues Table
function renderReportIssues() {
    const tbody = document.getElementById('reportIssuesBody');
    const emptyState = document.getElementById('emptyState');
    const issueCount = document.getElementById('issueCount');
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    // Update issue count
    issueCount.textContent = `${reportIssues.length} Issue${reportIssues.length !== 1 ? 's' : ''}`;
    
    // Show/hide empty state
    if (reportIssues.length === 0) {
        emptyState.style.display = 'block';
        document.getElementById('reportIssuesTable').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.getElementById('reportIssuesTable').style.display = 'table';
    
    // Add rows for each report issue
    reportIssues.forEach(issue => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', issue.id);
        
        // Get file icon based on extension
        let fileIcon = 'fa-file';
        const fileExt = issue.fileName.split('.').pop().toLowerCase();
        if (fileExt === 'pdf') {
            fileIcon = 'fa-file-pdf';
        } else if (fileExt === 'doc' || fileExt === 'docx') {
            fileIcon = 'fa-file-word';
        } else if (fileExt === 'xls' || fileExt === 'xlsx') {
            fileIcon = 'fa-file-excel';
        } else if (fileExt === 'jpg' || fileExt === 'jpeg' || fileExt === 'png') {
            fileIcon = 'fa-file-image';
        } else if (fileExt === 'txt') {
            fileIcon = 'fa-file-alt';
        }
        
        row.innerHTML = `
            <td>${issue.reportId}</td>
            <td>${issue.reportRoll}</td>
            <td>${issue.issueName}</td>
            <td>
                <a href="#" class="file-link" onclick="openFile('${issue.fileName}'); return false;">
                    <i class="fas ${fileIcon}"></i> ${issue.fileName}
                </a>
            </td>
            <td>
                <button class="btn-delete" onclick="deleteReportIssue(${issue.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

console.log('Report Issues page loaded successfully!');
*/
const reportForm = document.getElementById("reportForm");

// ======================
// ADD / UPDATE REPORT
// ======================

reportForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const formData = new FormData();

    formData.append("reportId", document.getElementById("reportId").value);
    formData.append("reportRoll", document.getElementById("reportRoll").value);
    formData.append("issueName", document.getElementById("issueName").value);

    const file = document.getElementById("issueFile").files[0];

    if (file) {
        formData.append("file", file);
    }

    const editId = reportForm.getAttribute("data-edit-id");

    try {

        let response;

        if (editId) {

            response = await fetch(`http://localhost:8084/updateReport/${editId}`, {
                method: "PUT",
                body: formData
            });

            alert("Report Updated Successfully");

        } else {

            response = await fetch("http://localhost:8084/report", {
                method: "POST",
                body: formData
            });

            alert("Report Added Successfully");

        }

        if (!response.ok) {
            throw new Error("Operation Failed");
        }

        reportForm.reset();

        reportForm.removeAttribute("data-edit-id");

        closeReportForm();

        getAllReports();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});


// ======================
// GET ALL REPORT
// ======================

async function getAllReports() {

    try {

        const response = await fetch("http://localhost:8084/allReport");

        if (!response.ok) {
            throw new Error("Failed To Load");
        }

        const data = await response.json();

        const tbody = document.getElementById("reportIssuesBody");

        tbody.innerHTML = "";

        data.forEach(report => {

            tbody.innerHTML += `

            <tr>

                <td>${report.id}</td>

                <td>${report.reportRoll}</td>

                <td>${report.issueName}</td>

               <td>
    <a href="http://localhost:8084/report/file/${report.id}" target="_blank">
        ${report.fileName}
    </a>
</td>

                <td>

                    <button onclick="editReport(${report.id})">
                        Edit
                    </button>

                    <button onclick="deleteReport(${report.id})">
                        Delete
                    </button>

                </td>

            </tr>

            `;

        });

    } catch (error) {

        console.error(error);

    }

}

getAllReports();


// ======================
// EDIT
// ======================

async function editReport(id) {

    try {

        const response = await fetch(`http://localhost:8084/report/${id}`);

        if (!response.ok) {
            throw new Error("Failed");
        }

        const report = await response.json();

        openReportForm();

        document.getElementById("reportId").value = report.reportId;
        document.getElementById("reportRoll").value = report.reportRoll;
        document.getElementById("issueName").value = report.issueName;

        document.getElementById("reportForm")
                .setAttribute("data-edit-id", id);

        document.querySelector("#reportModal h3").innerText = "Update Report";

        document.querySelector("#reportForm button[type='submit']").innerText = "Update Report";

    } catch (error) {

        console.error(error);

    }

}


// ======================
// DELETE
// ======================

async function deleteReport(id) {

    if (!confirm("Delete Report ?")) {

        return;

    }

    try {

        const response = await fetch(`http://localhost:8084/deleteReport/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {

            throw new Error("Delete Failed");

        }

        alert("Deleted Successfully");

        getAllReports();

    } catch (error) {

        console.error(error);

    }

}