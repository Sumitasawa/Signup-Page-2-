const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");

const emailmsg = document.getElementById("emailmsg");
const passmsg = document.getElementById("passmsg");
const form = document.getElementById("signupForm");


emailInput.addEventListener("input", () => {
    const value = emailInput.value;
    if (value.length > 3 && value.includes("@") && value.includes(".")) {
        emailmsg.textContent = "All good to go!";
        emailmsg.className = "success";
    } else {
        emailmsg.textContent = "Make sure email is more than 3 characters and has @ and a .";
        emailmsg.className = "error";
    }
});


passInput.addEventListener("input", () => {
    const value = passInput.value;
    if (value.length > 8) {
        passmsg.textContent = "All good to go!";
        passmsg.className = "success";
    } else {
        passmsg.textContent = "Make sure password is more than 8 characters.";
        passmsg.className = "error";
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (confirm("Are you want to submit?")) {
        alert("Successful signup!");
    } else {
        
        emailInput.value = "";
        passInput.value = "";

        emailmsg.textContent = "Make sure email is more than 3 characters and has @ and a .";
        emailmsg.className = "error";

        passmsg.textContent = "Make sure password is more than 8 characters.";
        passmsg.className = "error";
    }
});
