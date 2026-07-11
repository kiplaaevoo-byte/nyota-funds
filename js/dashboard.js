async function loadDashboard() {

    try {

        const response = await fetch("/api/auth/me");

        const result = await response.json();

        if (!result.success) {

            window.location.href = "login.html";
            return;

        }

        const user = result.user;

        document.getElementById("welcome").textContent =
            `Welcome, ${user.fullname}`;

        document.getElementById("balance").textContent =
            `KES ${Number(user.balance).toLocaleString()}`;

    } catch (error) {

        console.error(error);

        window.location.href = "login.html";

    }

}

loadDashboard();


// Logout

const logout = document.getElementById("logout");

if (logout) {

    logout.addEventListener("click", async function(e){

        e.preventDefault();

        await fetch("/api/auth/logout", {

            method:"POST"

        });

        window.location.href = "login.html";

    });

}