/* ---------- USER COUNT (API READY) ---------- */
const totalUsersElement = document.querySelectorAll(".count");


function loadUserCount() {
  totalUsersElement.innerHTML = `${count}`;
}

loadUserCount();

/* ---------- SCROLL TO TOP ---------- */
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
    topBtn.style.opacity = "1";
    topBtn.style.pointerEvents = "auto";
  } else {
    topBtn.style.opacity = "0";
    topBtn.style.pointerEvents = "none";
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- THEME TOGGLE ---------- */
const themeBtn = document.getElementById("themeToggle");

function updateThemeIcon() {
  themeBtn.classList.add("rotate");

  setTimeout(() => {
    themeBtn.innerHTML = document.body.classList.contains("dark")
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';

    themeBtn.classList.remove("rotate");
  }, 200);
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

updateThemeIcon();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
  updateThemeIcon();
});




/* ---------- NAVBAR TOGGLE ---------- */
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");
const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector("[data-dropdown]");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* ---------- DROPDOWN ---------- */
dropdownToggle.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault();
    e.stopPropagation();
    dropdown.classList.toggle("open");
  }
});

/* Close dropdown when clicking outside */
document.addEventListener("click", () => {
  dropdown.classList.remove("open");
});

/* Close mobile menu when clicking normal links */
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", (e) => {
    if (link.hasAttribute("data-dropdown")) return; // do NOT close for Explore
    navLinks.classList.remove("active");
  });
});


/* ---------- ACTIVE LINK BASED ON URL ---------- */
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.href == window.location.href) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

/* ---------- NAVBAR HIDE ON SCROLL ---------- */
let lastScrollY = window.scrollY;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY && window.scrollY > 100) {
    navbar.style.top = "-80px";
  } else {
    navbar.style.top = "0";
  }
  lastScrollY = window.scrollY;
});


/* ---------- SCROLL ANIMATIONS ---------- */
const animatedElements = document.querySelectorAll(
  ".scroll-fade, .scroll-slide, .scroll-zoom, .scroll-img"
);

const scrollObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("scroll-show");
        observer.unobserve(entry.target); // animate once
      }
    });
  },
  {
    threshold: 0.15
  }
);

animatedElements.forEach(el => scrollObserver.observe(el));

/* ---------- COUNT UP ANIMATION ---------- */
const counters = document.querySelectorAll(".count");

const speed = 80; // lower = faster

const runCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  let current = 0;

  const increment = Math.ceil(target / speed);

  const updateCount = () => {
    current += increment;

    if (current < target) {
      counter.textContent = current.toLocaleString();
      requestAnimationFrame(updateCount);
    } else {
      counter.textContent = target.toLocaleString();
    }
  };

  updateCount();
};

/* ---------- START COUNT WHEN VISIBLE ---------- */
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        obs.unobserve(entry.target); // run only once
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach(counter => observer.observe(counter));
