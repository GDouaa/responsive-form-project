document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const department = document.getElementById("department").value;
    const bio = document.getElementById("bio").value;

    const gender = document.querySelector('input[name="gender"]:checked')?.value;

    const skills = [];
    document.querySelectorAll('input[name="skills"]:checked')
        .forEach(skill => skills.push(skill.value));

    const imageFile = document.getElementById("image").files[0];
    const reader = new FileReader();

    reader.onload = function() {
        const imageData = reader.result;

        const userData = {
            name,
            username,
            password,
            email,
            phone,
            gender,
            skills,
            department,
            bio,
            imageData
        };

        localStorage.setItem("userData", JSON.stringify(userData));
        window.location.href = "result.html";
    };

    reader.readAsDataURL(imageFile);
});