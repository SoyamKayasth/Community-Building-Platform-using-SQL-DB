/* ---------- THEME TOGGLE (PRODUCTION READY) ---------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

/* Load saved theme */
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeIcon.classList.replace("fa-moon", "fa-sun");
  themeToggle.setAttribute("aria-pressed", "true");
}

/* Toggle theme */
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");

  /* Animate icon */
  themeToggle.classList.add("rotate");
  setTimeout(() => themeToggle.classList.remove("rotate"), 500);

  if (isDark) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
    themeToggle.setAttribute("aria-pressed", "false");
  }
});


/* ---------- MULTI STEP ---------- */
const steps = document.querySelectorAll(".form-step");
let currentStep = 0;

function showStep(index) {
  if (index < 0 || index >= steps.length) return;
  steps.forEach(step => step.classList.remove("active"));
  steps[index].classList.add("active");
}

document.querySelectorAll(".next").forEach(btn => {
  btn.addEventListener("click", () => {
    currentStep++;
    showStep(currentStep);
  });
});

document.querySelectorAll(".prev").forEach(btn => {
  btn.addEventListener("click", () => {
    currentStep--;
    showStep(currentStep);
  });
});

/* ---------- PASSWORD STRENGTH ---------- */
const password = document.getElementById("password");
const strengthText = document.getElementById("strengthText");

password.addEventListener("input", () => {
  const val = password.value;
  let strength = "Weak";

  if (val.length >= 8 && /[A-Z]/.test(val) && /\d/.test(val)) {
    strength = "Strong";
  } else if (val.length >= 6) {
    strength = "Medium";
  }

  strengthText.textContent = `Strength: ${strength}`;
});

/* ---------- CONFIRM PASSWORD ---------- */
const confirmPassword = document.getElementById("confirmPassword");
const matchMsg = document.getElementById("matchMsg");

confirmPassword.addEventListener("input", () => {
  matchMsg.textContent =
    confirmPassword.value === password.value
      ? "Passwords match ✅"
      : "Passwords do not match ❌";
});

/* ---------- IMAGE PREVIEW ---------- */
const avatarUrl = document.getElementById("avatarUrl");
const avatarPreview = document.getElementById("avatarPreview");

avatarUrl.addEventListener("input", () => {
  const url = avatarUrl.value.trim();
  if (!url) {
    avatarPreview.style.display = "none";
    return;
  }
  avatarPreview.src = url;
  avatarPreview.style.display = "block";
});

/* INIT */
showStep(0);

// Handle form submission resopnses
const form = document.getElementById("joinForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    username: form.username.value.trim(),
    email: form.email.value.trim(),
    password: form.password.value,
    role: form.role.value.trim(),
    skills: form.skills.value.trim(),
    phone: form.phone.value.trim(),
    city: form.city.value.trim(),
    country: form.country.value.trim(),
    avatar: form.avatar?.value || ""
  };

  try {
    const res = await fetch("/new", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (res.ok || res.status === 200) {
      alert(data.message);
      window.location.href = "/users";
    } else {
      alert(data.message || "Something went wrong");
    }

  } catch (err) {
    console.error(err);
    alert("Network error. Please try again.");
  }
});