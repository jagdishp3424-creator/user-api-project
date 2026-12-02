const fetchBtn = document.getElementById("fetchBtn");
const usersContainer = document.getElementById("usersContainer");
const message = document.getElementById("message");

fetchBtn.addEventListener("click", getUsers);

async function getUsers() {
    message.textContent = "Loading users...";
    usersContainer.innerHTML = "";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch user information.");
        }

        const users = await response.json();

        users.forEach(function(user) {
            const card = document.createElement("div");
            card.className = "user-card";

            card.innerHTML = `
                <h2>${user.name}</h2>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
            `;

            usersContainer.appendChild(card);
        });

        message.textContent = "";
    } catch (error) {
        message.textContent = "Error: Unable to fetch users.";
        message.style.color = "red";
    }
}