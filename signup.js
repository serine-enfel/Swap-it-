const container = document.getElementById('container');
const companyBtn = document.getElementById('companyBtn');
const individualBtn = document.getElementById('individualBtn');

companyBtn.addEventListener('click', () => {
    container.classList.add("active");
});

individualBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const userType = document.querySelector(".type-option.active").id.includes("individual")
    ? "individual"
    : "company";

  // Store user type
  localStorage.setItem("userType", userType);

  // Redirect to profile page
  window.location.href = "profile.html";
});