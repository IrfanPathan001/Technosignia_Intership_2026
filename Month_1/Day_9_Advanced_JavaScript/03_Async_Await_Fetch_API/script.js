
const loadButton = document.getElementById("loadUsers");
const userList = document.getElementById("userList");
const message = document.getElementById("message");

// Async function
const fetchUsers = async () => {

    try {
        message.textContent = "Loading users...";
        userList.innerHTML = "";

        // Fetch API request
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Check response
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert response into JSON
        const users = await response.json();

        message.textContent = "Users loaded successfully!";

        // Display users
        users.forEach(({ name, email, address }) => {

            const card = document.createElement("div");

            const heading = document.createElement("h3");
            heading.textContent = name;

            const emailText = document.createElement("p");
            emailText.textContent = `Email: ${email}`;

            const cityText = document.createElement("p");
            cityText.textContent = `City: ${address.city}`;

            card.append(heading, emailText, cityText);

            userList.appendChild(card);
        });

    } catch (error) {

        message.textContent = "Error: " + error.message;

    }
};

// Button click event
loadButton.addEventListener("click", fetchUsers);
