// Initialize dummy data for login
const users = [
    { username: "user1", password: "password1", role: "user" },
    { username: "admin1", password: "admin123", role: "admin" },
];

// Save dummy data to LocalStorage if not present
if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Dynamic routing
document.getElementById("user-login-btn").addEventListener("click", () => loginHandler("user"));
document.getElementById("admin-login-btn").addEventListener("click", () => loginHandler("admin"));

// Login handler function
function loginHandler(role) {
    const username = prompt(`Enter ${role} username:`);
    const password = prompt(`Enter ${role} password:`);
    const users = JSON.parse(localStorage.getItem("users"));

    const user = users.find((u) => u.username === username && u.password === password && u.role === role);

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert(`Welcome, ${username}! Redirecting to the ${role} dashboard...`);
        redirectToDashboard(role);
    } else {
        alert("Invalid credentials!");
    }
}

// Redirect to specific pages
function redirectToDashboard(role) {
    const targetPage = role === "admin" ? "adminn.html" : "user.html";
    window.location.href = targetPage;
}

// Overflowing bins page
document.querySelector('.btn-link[href="oflbin.html"]').addEventListener("click", () => {
    alert("Redirecting to Overflowing Bin page.");
});
