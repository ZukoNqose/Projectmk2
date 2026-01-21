document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });

  const data = await response.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "profile.html";
  } else {
    document.getElementById("error").innerText = data.message;
  }
});

function saveProfile() {
  document.getElementById("message").innerText = "Profile updated successfully";
}
document.getElementById("profileForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const response = await fetch("/api/profile/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      dob: document.getElementById("dob").value
    })
  });

  const data = await response.json();
  document.getElementById("message").innerText = data.message;
});
