


// featch api

document.getElementById("registerForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        rollno: document.getElementById("roll").value,
        teamleader: document.getElementById("teamLeader").value,
        password: document.getElementById("Password").value
    };

    try {

        const response = await fetch("http://localhost:8084/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Registration Failed");
        }

        const result = await response.text();

        alert("Registration Sucessfull...");

        // Registration successful hone ke baad
        window.location.href = "index.html";

    } catch (error) {
        alert(error.message);
    }

});


// login 
