const hamburger = document.querySelector(".hamburger");
const navlinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navlinks.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", () => {
    const logged = localStorage.getItem("loggedIn");

    const msg = document.getElementById("msgLink");
    const cmnt = document.getElementById("commentLink");
    const profile = document.getElementById("profileSection");
    const authButtons = document.getElementById("authButtons");
    const logoutBtn = document.getElementById("logoutBtn");

    if (logged === "true") {
        // enable links
        msg.style.pointerEvents = "auto";
        msg.style.opacity = "1";

        cmnt.style.pointerEvents = "auto";
        cmnt.style.opacity = "1";

        // show profile
        profile.style.display = "flex";

        // show logout button
        logoutBtn.style.display = "inline-block";

        // hide login + signup buttons
        authButtons.querySelector(".login-btn").style.display = "none";
        authButtons.querySelector(".signup-btn").style.display = "none";
    } 
    else {
        // disable links
        msg.style.pointerEvents = "none";
        msg.style.opacity = "0.4";

       

        // hide profile
        profile.style.display = "none";

        // hide logout button
        logoutBtn.style.display = "none";

        // show login/signup
        authButtons.querySelector(".login-btn").style.display = "inline-block";
        authButtons.querySelector(".signup-btn").style.display = "inline-block";
    }

    // logout event
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedIn");
        window.location.href = "home.html";
    });
});