// Project Documentation Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load documents from localStorage
    loadDocuments();
    
    // Form submission handler
    document.getElementById('documentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const isEdit = document.getElementById('submitBtn').textContent === 'Update Status';
        if (isEdit) {
            updateDocumentStatus();
        } else {
            addDocument();
        }
    });
    
    // Close modal when clicking outside
    document.getElementById('documentModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeDocumentForm();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDocumentForm();
        }
    });
});

// Documents array
let documents = [];

// Load documents from localStorage
function loadDocuments() {
    const stored = localStorage.getItem('projectDocuments');
    if (stored) {
        documents = JSON.parse(stored);
    }
    renderDocuments();
}

// Save documents to localStorage
function saveDocuments() {
    localStorage.setItem('projectDocuments', JSON.stringify(documents));
}

// Go to Dashboard
function goToDashboard() {
    window.location.href = 'UserDashboard.html';
}

// Open Document Form
function openDocumentForm() {
    const modal = document.getElementById('documentModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form and set to add mode
    document.getElementById('documentForm').reset();
    document.getElementById('modalTitle').textContent = 'Add Project Document';
    document.getElementById('submitBtn').textContent = 'Add Document';
    
    // Enable all fields
    document.getElementById('docId').disabled = false;
    document.getElementById('docName').disabled = false;
    document.getElementById('docFile').disabled = false;
}

// Edit Document Status
function editDocumentStatus(id) {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;
    
    const modal = document.getElementById('documentModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Set to edit mode and populate form
    document.getElementById('modalTitle').textContent = 'Edit Document Status';
    document.getElementById('submitBtn').textContent = 'Update Status';
    
    // Disable ID, Name, and File fields - only allow status change
    document.getElementById('docId').value = doc.docId;
    document.getElementById('docId').disabled = true;
    
    document.getElementById('docName').value = doc.docName;
    document.getElementById('docName').disabled = true;
    
    document.getElementById('docFile').disabled = true;
    
    // Enable and set status
    document.getElementById('actionStatus').value = doc.actionStatus;
    
    // Store the ID being edited
    document.getElementById('documentForm').setAttribute('data-edit-id', id);
}

// Close Document Form
function closeDocumentForm() {
    const modal = document.getElementById('documentModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form and clear edit ID
    document.getElementById('documentForm').reset();
    document.getElementById('documentForm').removeAttribute('data-edit-id');
    document.getElementById('modalTitle').textContent = 'Add Project Document';
    document.getElementById('submitBtn').textContent = 'Add Document';
    
    // Enable all fields
    document.getElementById('docId').disabled = false;
    document.getElementById('docName').disabled = false;
    document.getElementById('docFile').disabled = false;
}


/*
// Add Document
function addDocument() {
    const docId = document.getElementById('docId').value;
    const docName = document.getElementById('docName').value;
    const fileInput = document.getElementById('docFile');
    const actionStatus = document.getElementById('actionStatus').value;
    
    // Check if document ID already exists
    if (documents.some(doc => doc.docId === docId)) {
        alert('A document with this ID already exists!');
        return;
    }
    
    // Get file name
    let fileName = 'No file';
    if (fileInput.files.length > 0) {
        fileName = fileInput.files[0].name;
    }
    
    // Create new document object
    const newDocument = {
        id: documents.length + 1,
        docId: docId,
        docName: docName,
        fileName: fileName,
        actionStatus: actionStatus
    };
    
    // Add to array
    documents.push(newDocument);
    
    // Save to localStorage
    saveDocuments();
    
    // Render table
    renderDocuments();
    
    // Close form
    closeDocumentForm();
    
    // Show success message
    alert('Document added successfully!');
}

// Update Document Status
function updateDocumentStatus() {
    const editId = parseInt(document.getElementById('documentForm').getAttribute('data-edit-id'));
    const actionStatus = document.getElementById('actionStatus').value;
    
    // Find the document to update
    const docIndex = documents.findIndex(d => d.id === editId);
    if (docIndex === -1) {
        alert('Document not found!');
        return;
    }
    
    // Update only the status
    documents[docIndex].actionStatus = actionStatus;
    
    // Save to localStorage
    saveDocuments();
    
    // Render table
    renderDocuments();
    
    // Close form
    closeDocumentForm();
    
    // Show success message
    alert('Document status updated successfully!');
}

// Delete Document
function deleteDocument(id) {
    if (confirm('Are you sure you want to delete this document?')) {
        documents = documents.filter(doc => doc.id !== id);
        saveDocuments();
        renderDocuments();
        alert('Document deleted successfully!');
    }
}

// Open File
function openFile(fileName) {
    if (fileName === 'No file') {
        alert('No file attached to this document.');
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

// Get status badge class
function getStatusBadgeClass(status) {
    switch(status) {
        case 'complete':
            return 'status-complete';
        case 'in-progress':
            return 'status-in-progress';
        case 'not-started':
            return 'status-not-started';
        case 'good':
            return 'status-good';
        default:
            return 'status-not-started';
    }
}

// Get status display text
function getStatusDisplayText(status) {
    switch(status) {
        case 'complete':
            return 'Complete';
        case 'in-progress':
            return 'In Progress';
        case 'not-started':
            return 'Not Started';
        case 'good':
            return 'Good';
        default:
            return 'Not Started';
    }
}

// Render Documents Table
function renderDocuments() {
    const tbody = document.getElementById('documentBody');
    const emptyState = document.getElementById('emptyState');
    const docCount = document.getElementById('docCount');
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    // Update document count
    docCount.textContent = `${documents.length} Document${documents.length !== 1 ? 's' : ''}`;
    
    // Show/hide empty state
    if (documents.length === 0) {
        emptyState.style.display = 'block';
        document.getElementById('documentTable').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.getElementById('documentTable').style.display = 'table';
    
    // Add rows for each document
    documents.forEach(doc => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', doc.id);
        
        // Get file icon based on extension
        let fileIcon = 'fa-file';
        const fileExt = doc.fileName.split('.').pop().toLowerCase();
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
        
        // Get status badge
        const statusClass = getStatusBadgeClass(doc.actionStatus);
        const statusText = getStatusDisplayText(doc.actionStatus);
        
        row.innerHTML = `
            <td>${doc.docId}</td>
            <td>${doc.docName}</td>
            <td>
                <a href="#" class="file-link" onclick="openFile('${doc.fileName}'); return false;">
                    <i class="fas ${fileIcon}"></i> ${doc.fileName}
                </a>
            </td>
            <td>
                <span class="status-badge ${statusClass}">${statusText}</span>
            </td>
            <td>
                <button class="btn-edit" onclick="editDocumentStatus(${doc.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" onclick="deleteDocument(${doc.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

console.log('Project Documentation page loaded successfully!');
*/

// add+update
documentForm.addEventListener("submit",async function(e){

e.preventDefault();


let formData=new FormData();


formData.append(
"docName",
document.getElementById("docName").value
);


formData.append(
"actionStatus",
document.getElementById("actionStatus").value
);



let file=document.getElementById("docFile").files[0];


if(file){
    formData.append("file",file);
}



let editId =
documentForm.getAttribute("data-edit-id");



let response;



if(editId){


    response = await fetch(
    `http://localhost:8084/updateDocument/${editId}`,
    {

        method:"PUT",

        body:formData

    });



}
else{


    response = await fetch(
    "http://localhost:8084/addDocument",
    {

        method:"POST",

        body:formData

    });


}




if(response.ok){


alert(
editId ?
"Document Updated Successfully":
"Document Added Successfully"
);



documentForm.reset();


documentForm.removeAttribute(
"data-edit-id"
);



getAllDocuments();


closeDocumentForm();



}
else{


alert("Operation Failed");


}


});

//get 
async function getAllDocuments(){


let response=
await fetch(
"http://localhost:8084/allDocuments"
);


let data=
await response.json();



let tbody=
document.getElementById(
"documentBody"
);



tbody.innerHTML="";



data.forEach(doc=>{


tbody.innerHTML+=`

<tr>

<td>${doc.id}</td>

<td>${doc.docName}</td>


<td>
<a href="http://localhost:8084/document/file/${doc.id}"
target="_blank">
${doc.fileName}
</a>
</td>


<td>${doc.actionStatus}</td>



<td>

<button onclick="editDocument(${doc.id})">
    Edit
</button>


<button onclick="deleteDocument(${doc.id})">
Delete
</button>


</td>


</tr>


`;



});


}

getAllDocuments();

// edit
async function editDocument(id){


    try{


        const response = await fetch(
            `http://localhost:8084/document/${id}`
        );


        if(!response.ok){
            throw new Error("Document not found");
        }


        const doc = await response.json();


        console.log(doc);



        // modal open
        openDocumentForm();



        document.getElementById("docName").value =
        doc.docName;


        document.getElementById("actionStatus").value =
        doc.actionStatus;



        document.getElementById("documentForm")
        .setAttribute(
            "data-edit-id",
            id
        );



        document.getElementById("modalTitle")
        .innerText="Update Project Document";



        document.getElementById("submitBtn")
        .innerText="Update";



    }
    catch(error){

        console.log(error);

        alert(error.message);

    }

}

// delete
async function deleteDocument(id){


if(!confirm("Delete Document?"))
return;



let response=
await fetch(
`http://localhost:8084/deleteDocument/${id}`,
{
method:"DELETE"
}
);



if(response.ok){

alert("Deleted");

getAllDocuments();

}


}