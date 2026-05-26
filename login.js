const users = [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "kenjie", password: "kenjie123", role: "cashier" }
];

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = users.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        alert("Invalid login");
        return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(user));

    window.location.href = "index.html";
}