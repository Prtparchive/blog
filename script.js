// Simple login function
function login() {
  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();

  if (user === "" || pass === "") {
    alert("⚠ Please enter both Username and Password.");
  } else {
    alert("✅ Login successful for " + user + "!");
  }
}