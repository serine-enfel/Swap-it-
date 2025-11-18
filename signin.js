const individualOption = document.getElementById('individual-option');
const companyOption = document.getElementById('company-option');

individualOption.addEventListener('click', () => {
  individualOption.classList.add('active');
  companyOption.classList.remove('active');
});

companyOption.addEventListener('click', () => {
  companyOption.classList.add('active');
  individualOption.classList.remove('active');
});

const signinForm = document.getElementById("signin-form");

signinForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Detect which option is active
  const userType = document.querySelector(".type-option.active").id.includes("individual")
    ? "individual"
    : "company";

  // Save user type
  localStorage.setItem("userType", userType);
localStorage.setItem("loggedIn", "true");  
  // Redirect to profile page
  window.location.href = "profile.html";
});