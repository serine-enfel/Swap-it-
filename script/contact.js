const inputs = document.querySelectorAll(".input");

function focusFunc() {
  let parent = this.parentNode;
  parent.classList.add("focus");
}

function blurFunc() {
  let parent = this.parentNode;
  if (this.value == "") {
    parent.classList.remove("focus");
  }
}

inputs.forEach((input) => {
  input.addEventListener("focus", focusFunc);
  input.addEventListener("blur", blurFunc);
});    

const Submit_Btn = document.querySelector(".btn");

Submit_Btn.addEventListener("click", (event) => {
    event.preventDefault(); // prevent submission
    checkInputs();
});

function checkInputs() {
    inputs.forEach(input => {
        const value = input.value.trim();

        // Get or create <small> for error message
        let small = input.parentElement.querySelector("small");
        if (!small) {
            small = document.createElement("small");
            input.parentElement.appendChild(small);
        }

        if (input.type === "text") {
            if (value === "") setErrorFor(input, "Name cannot be blank");
            else setSuccessFor(input);
        } else if (input.type === "email") {
            if (value === "") setErrorFor(input, "Email cannot be blank");
            else if (!isEmail(value)) setErrorFor(input, "Email is not valid");
            else setSuccessFor(input);
        } else if (input.type === "tel") {
            if (value !== "" && !isPhone(value)) setErrorFor(input, "Phone number is not valid");
            else setSuccessFor(input);
        } else if (input.tagName.toLowerCase() === "textarea") {
            if (value === "") setErrorFor(input, "Message cannot be blank");
            else setSuccessFor(input);
        }
    });
}

function setErrorFor(input, message) {
    const small = input.parentElement.querySelector("small");
    small.innerText = message;
    input.classList.remove("success");
    input.classList.add("error");
}

function setSuccessFor(input) {
    const small = input.parentElement.querySelector("small");
    small.innerText = "";
    input.classList.remove("error");
    input.classList.add("success");
}

function isEmail(email) {
    return /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(email);
}

function isPhone(phone) {
    return /^([0]{1}[5-7]{1}[0-9]{8})$/.test(phone);
}