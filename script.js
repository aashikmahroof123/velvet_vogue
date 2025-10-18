document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    var xhr = new XMLHttpRequest();
    xhr.open("POST", "login.php", true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var response = JSON.parse(xhr.responseText);
            if (response.message === "Login successful") {
                window.location.href = "dashboard.php"; // Redirect to the dashboard or another page
            } else {
                document.getElementById("error-message").textContent = response.message;
            }
        }
    };

    xhr.send("email=" + encodeURIComponent(email) + "&password=" + encodeURIComponent(password));
    
   
});
