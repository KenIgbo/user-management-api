async function getUsers() {
    const usersList = document.getElementById("users-list");

    if (!usersList) {
        console.error("The users-list element was not found.");
        return;
    }

    try {
        const response = await fetch("/users");

        if (!response.ok) {
            throw new Error(`Failed to fetch users: ${response.status}`);
        }

        const users = await response.json();

        usersList.innerHTML = "";

        for (let i = 0; i < users.length; i++) {
            const row = document.createElement("tr")

            row.innerHTML = `
                <td>${i+1}</td>
                <td>${users[i].name}</td>
                <td>${users[i].email}</td>
                <td>${users[i].age}</td>
                <td>${users[i].sex}</td>

                <td>
                    <button type="submit" onclick="updateUser(${users[i].id})">Update</button>
                    <button type="submit" onclick="deleteUser(${users[i].id})">Delete</button>
                </td>
            `;

            usersList.appendChild(row);
        };

    } catch (error) {
        console.error("Error loading users:", error);
    }
}


// Login
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Both fields are required")
            return;
        }

        try {
            const response = await fetch("/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({email, password})
            });

            const data = await response.json();

            if (response.ok && data.status === "success") {
                window.location.href = data.redirect;
                alert(data.message);
                
            } else {
                alert(data.message || "Login failed.");
            }

        } catch (error) {
            console.error("Login error:", error);
        }
    });
}


// Add User
const userForm = document.getElementById("user-form");

if (userForm) {
    userForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const age = document.getElementById("age").value;
        const sex = document.getElementById("sex").value;

        if (!name || !email || !age || !sex) {
            alert("all fields required!");
            return;
        }

        if (age < 20) {
            alert("User must be 20 years or over");
            return;
        }

        try {
            const response = await fetch("/users", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({name: name, email: email, age: Number(age), sex: sex})
            });

            const data = await response.json();

            if (response.ok && data.status === "success") {
                await getUsers();

                userForm.reset();

                alert(data.message);
            } else {
                alert(data.message || "Failed to create user.");
            }

        } catch (error) {
            console.error("Error creating user:", error);
        }
    });
}


// Update User
async function updateUser(userID) {

    const name = prompt("Enter new or current name:").trim();
    if (name === "") {
        alert("Name cannot be empty");
        return;
    }

    const age = prompt("Enter new or current age:").trim();
    if (age === "") {
        alert ("Age cannot be empty");
        return;
    }

    if (age.includes(" ")) {
        alert("Invalid input");
        return;
    }

    const ageInt = Number.parseInt(age, 10);

    if (Number.isNaN(ageInt)) {
        alert("Input must be a number");
        return;
    }

    if (ageInt < 20) {
        alert("User must be 20 years or over");
        return;
    }

    try {
        const response = await fetch(`/users/${userID}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name: name, age: Number(ageInt)})
        });

        const data = await response.json();

        if (response.ok && data.status === "success") {
            await getUsers();

            alert(data.message);
        } else {
            alert("Something went wrong");
        }

    } catch (error) {
        console.error("Error updating user:", error);
    }
}


// Delete User
async function deleteUser(userID) {
    try {
        const response = await fetch(`/users/${userID}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (response.ok && data.status === "success") {
            await getUsers();

            alert(data.message);
        } else {
            alert("Something went wrong");
        }

    } catch (error) {
        console.error("Error deleting user:", error);
    }
}

// Load Users
getUsers();
