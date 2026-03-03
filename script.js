document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");
    const uploadBtn = document.getElementById("uploadBtn");
    const imageInput = document.getElementById("image");
    const fileName = document.getElementById("fileName");

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const message = document.getElementById("passwordMessage");

    const yearSelect = document.getElementById("year");
    const departmentSelect = document.getElementById("department");

    // File upload button
    uploadBtn.addEventListener("click", () => {
        imageInput.click();
    });

    imageInput.addEventListener("change", () => {
        fileName.textContent = imageInput.files[0]?.name || "No file chosen";
    });

    // Password match check
    confirmPassword.addEventListener("input", () => {
        if (password.value === confirmPassword.value) {
            message.textContent = "Passwords match ✓";
            message.style.color = "green";
        } else {
            message.textContent = "Passwords do not match ✗";
            message.style.color = "red";
        }
    });

    // Disable department for L1 & L2
    yearSelect.addEventListener("change", () => {
        if (yearSelect.value === "L1" || yearSelect.value === "L2") {
            departmentSelect.disabled = true;
            departmentSelect.value = "";
        } else {
            departmentSelect.disabled = false;
        }
    });

    // Submit
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (password.value !== confirmPassword.value) {
            alert("Passwords do not match");
            return;
        }

        if (!imageInput.files[0]) {
            alert("Please select an image");
            return;
        }

        const skills = [];
        document.querySelectorAll('input[name="skills"]:checked')
            .forEach(s => skills.push(s.value));

        const reader = new FileReader();

        reader.onload = function () {

            const userData = {
                name: document.getElementById("name").value,
                username: document.getElementById("username").value,
                password: password.value,
                email: document.getElementById("email").value,
                phone: document.getElementById("phone").value,
                year: yearSelect.value,
                department: departmentSelect.value || "Not Applicable",
                skills: skills,
                image: reader.result
            };

            localStorage.setItem("userData", JSON.stringify(userData));

            window.location.href = "result.html";
        };

        reader.readAsDataURL(imageInput.files[0]);
    });

});