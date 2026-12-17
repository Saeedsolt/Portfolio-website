// el
const navBtn = document.querySelectorAll(".nav-btn");
const HomeBtn = document.querySelector(".Home-btn");
const aboutBtn = document.querySelector(".about-btn");
const projectBtn = document.querySelector(".project-btn");
const contcatBtn = document.querySelector(".contact-btn");
const mood = document.querySelector(".mood");
const container = document.getElementById("rain");
const titleHeader = document.querySelector(".title-header");
const spinner = document.querySelector(".spinner");
const linkMenu = document.querySelectorAll(".link-menu");
const sectionAbout = document.querySelector("#about");

const colors = ["#2dd4bf", "#5eead4", "#14b8a6", "#99f6e4"];

const textName = "Saeed Soltani";
let index = 0;

function typeText() {
  if (index < textName.length) {
    titleHeader.textContent += textName[index];
    index++;
    setTimeout(typeText, 200);
  }
}
if (titleHeader) {
  window.addEventListener("load", typeText);
}

navBtn.forEach((item) => {
  item.addEventListener("click", () => {
    navBtn.forEach((item) => item.classList.remove("active"));
    item.classList.add("active");
  });
});

HomeBtn.addEventListener("click", () => {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 300);
});
if (sectionAbout) {
  aboutBtn.addEventListener("click", () => {
    window.location.href = "#about";
    sectionAbout.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}
projectBtn.addEventListener("click", () => {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "project.html";
  }, 300);
});
contcatBtn.addEventListener("click", () => {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "contact.html";
  }, 300);
});

// dark and light mood
mood.addEventListener("click", () => {
  document.body.classList.toggle("light-mood");
});

for (let i = 0; i < 20; i++) {
  const particle = document.createElement("span");

  particle.classList.add("particle");

  const size = Math.random() * 4 + 2;

  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;

  particle.style.left = `${Math.random() * 100}%`;

  particle.style.background = colors[Math.floor(Math.random() * colors.length)];

  particle.style.boxShadow = `0 0 10px ${particle.style.background}`;

  particle.style.animationDuration = `${Math.random() * 8 + 5}s`;

  particle.style.animationDelay = `${Math.random() * 10}s`;
  if (container) {
    container.appendChild(particle);
  }
}

// load
window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");

  setTimeout(() => {
    preloader.classList.add("hide");

    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
  }, 300);
});

// menu header
linkMenu.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const dataLink = item.dataset.link;
    if (dataLink === "home-link") {
      window.location = "index.html";
    } else if (dataLink === "about-link") {
      window.location = "#about";
    } else if (dataLink === "project-link") {
      window.location = "project.html";
    } else if (dataLink === "contact-link") {
      window.location = "contact.html";
    }

    linkMenu.forEach((item) => {
      item.classList.remove("active-link");
    });
    item.classList.add("active-link");
  });
});

// lezy loding
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");

      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".lazy-item").forEach((item) => {
  observer.observe(item);
});
