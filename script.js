const screenshotItems = [
  {
    src: "screenshoots/Screenshot 2026-03-20 110158.png",
    title: "Login Screen",
    module: "Authentication",
    description: "Secure sign-in page where users access the Fleet Management platform using role-based credentials.",
    points: ["Clean login form", "Fast access for operations teams"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-20 113607.png",
    title: "Add Water Reading Modal",
    module: "Utility Monitoring",
    description: "A focused modal form for quickly entering new water consumption records with date, location, units, and cost.",
    points: ["Minimal fields for faster entry", "Clear Save and Cancel actions"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-20 114755.png",
    title: "Water Readings Table",
    module: "Utility Monitoring",
    description: "Structured table listing water entries, helping managers validate records and track costs over time.",
    points: ["Filter and pagination support", "Simple data visibility"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-20 125625.png",
    title: "MongoDB Collection",
    module: "Database Layer",
    description: "MongoDB Atlas Data Explorer view showing fleet-related collections used by the backend services.",
    points: ["Document-oriented storage", "Flexible schema for fleet modules"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-22 094534.png",
    title: "Machines Collection",
    module: "Database Layer",
    description: "Machines collection setup in MongoDB for storing machine and maintenance linked records.",
    points: ["Supports machine lifecycle tracking", "Ready for service integration"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-22 135614.png",
    title: "Attendance Modal",
    module: "Attendance",
    description: "Attendance dialog with auto-detected check-in time and location, improving trust and traceability.",
    points: ["Automatic timestamp capture", "Status dropdown for quick updates"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213633.png",
    title: "Dashboard Overview",
    module: "Dashboard",
    description: "Main dashboard combining KPI cards, charts, recent activities, and module insights for leadership visibility.",
    points: ["Visual summary of operations", "Decision support at a glance"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213646.png",
    title: "Vehicle Management",
    module: "Vehicle Management",
    description: "Vehicle page displaying registration details, status, branch mapping, and profile preview.",
    points: ["Organized vehicle data", "Supports profile-driven management"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213704.png",
    title: "Create Vehicle Modal",
    module: "Vehicle Management",
    description: "Form to register new vehicles with core details like make, model, year, branch, and active state.",
    points: ["Guided data entry", "Keeps vehicle registry up to date"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213718.png",
    title: "Fuel Management",
    module: "Fuel Tracking",
    description: "Fuel management dashboard with trend graph and transaction table to monitor fuel usage and spending.",
    points: ["Fuel cost trend visualization", "Efficiency metrics by vehicle"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213739.png",
    title: "Add Fuel Log Modal",
    module: "Fuel Tracking",
    description: "Quick input modal for creating fuel log entries including vehicle, quantity, cost, and mileage.",
    points: ["Optimized for daily logging", "Supports performance analysis"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213753.png",
    title: "Utility Monitoring",
    module: "Utility Monitoring",
    description: "Unified screen comparing water and electricity consumption with side-by-side readings tables.",
    points: ["Comparison chart for utility planning", "Separate lists for water and electricity"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213805.png",
    title: "Add Electricity Reading",
    module: "Utility Monitoring",
    description: "Electricity reading form for recording date, location, units, and cost in a clean guided flow.",
    points: ["Consistent modal design", "Fast utility data capture"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213818.png",
    title: "Add Water Reading",
    module: "Utility Monitoring",
    description: "Water reading modal supporting periodic meter updates for cost control and trend analysis.",
    points: ["Simple and user-friendly", "Supports budget tracking"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213835.png",
    title: "Inventory & Purchasing",
    module: "Inventory",
    description: "Inventory workspace with sections for products, suppliers, purchase orders, and stock movement history.",
    points: ["Procurement visibility", "Helps prevent stockouts"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213904.png",
    title: "Machine & Asset Management",
    module: "Machine & Asset",
    description: "Asset and machine screen with maintenance schedules and service history in one operational panel.",
    points: ["Maintenance lifecycle tracking", "Asset health visibility"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213917.png",
    title: "Attendance System",
    module: "Attendance",
    description: "Attendance dashboard showing daily records and monthly summaries for workforce monitoring.",
    points: ["Single view for attendance logs", "Supports HR reporting"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 213939.png",
    title: "Mark Attendance",
    module: "Attendance",
    description: "Mark attendance modal with check-in details, optional checkout, and status control for each employee.",
    points: ["Location and time awareness", "Fast attendance submission"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 214211.png",
    title: "Notifications (Light)",
    module: "Notifications & Alerts",
    description: "Light-theme notifications interface with alert threshold table and stream section for system events.",
    points: ["Readable dashboard layout", "Prepared for alert engine integration"]
  },
  {
    src: "screenshoots/Screenshot 2026-03-23 214231.png",
    title: "Notifications (Dark)",
    module: "Notifications & Alerts",
    description: "Dark-theme version of notifications proving visual consistency and comfortable low-light usability.",
    points: ["Theme parity across modules", "Modern night-view experience"]
  }
];

const preloader = document.getElementById("preloader");
const themeToggle = document.getElementById("themeToggle");
const htmlRoot = document.documentElement;
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-link");

const sliderTrack = document.getElementById("sliderTrack");
const sliderDots = document.getElementById("sliderDots");
const thumbGrid = document.getElementById("thumbGrid");
const slideCaption = document.getElementById("slideCaption");
const slideCount = document.getElementById("slideCount");
const slideModule = document.getElementById("slideModule");
const slideDescription = document.getElementById("slideDescription");
const slidePoints = document.getElementById("slidePoints");
const walkthroughList = document.getElementById("walkthroughList");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;
let autoSlideTimer;

function setTheme(theme) {
  htmlRoot.setAttribute("data-theme", theme);
  const icon = themeToggle.querySelector("i");
  icon.className = theme === "dark" ? "fa-regular fa-sun" : "fa-regular fa-moon";
  localStorage.setItem("fleetTheme", theme);
}

function initTheme() {
  const saved = localStorage.getItem("fleetTheme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  setTheme(saved || preferred);
}

function createSlider() {
  sliderTrack.innerHTML = "";
  sliderDots.innerHTML = "";
  thumbGrid.innerHTML = "";

  screenshotItems.forEach((item, index) => {
    const slide = document.createElement("article");
    slide.className = "slide";
    slide.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    sliderTrack.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    sliderDots.appendChild(dot);

    const thumb = document.createElement("button");
    thumb.className = "thumb";
    thumb.setAttribute("aria-label", `Open ${item.title}`);
    thumb.innerHTML = `<img src="${item.src}" alt="Thumbnail ${item.title}" loading="lazy">`;
    thumb.addEventListener("click", () => goToSlide(index));
    thumbGrid.appendChild(thumb);
  });

  updateSliderUI();
}

function updateSliderUI() {
  const current = screenshotItems[currentSlide];
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  document.querySelectorAll(".dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });

  document.querySelectorAll(".thumb").forEach((thumb, idx) => {
    thumb.classList.toggle("active", idx === currentSlide);
  });

  slideCaption.textContent = current.title;
  slideCount.textContent = `${currentSlide + 1} / ${screenshotItems.length}`;
  slideModule.textContent = current.module;
  slideDescription.textContent = current.description;

  slidePoints.innerHTML = "";
  current.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    slidePoints.appendChild(li);
  });

  document.querySelectorAll(".walkthrough-list li").forEach((item, idx) => {
    item.classList.toggle("active", idx === currentSlide);
  });
}

function createWalkthroughList() {
  walkthroughList.innerHTML = "";

  screenshotItems.forEach((item, index) => {
    const row = document.createElement("li");
    const jump = document.createElement("button");
    jump.type = "button";
    jump.textContent = `${index + 1}. ${item.title} (${item.module})`;
    jump.addEventListener("click", () => goToSlide(index));

    const info = document.createElement("span");
    info.textContent = ` - ${item.description}`;

    row.appendChild(jump);
    row.appendChild(info);
    walkthroughList.appendChild(row);
  });
}

function goToSlide(index) {
  currentSlide = (index + screenshotItems.length) % screenshotItems.length;
  updateSliderUI();
  resetAutoSlide();
}

function next() {
  goToSlide(currentSlide + 1);
}

function prev() {
  goToSlide(currentSlide - 1);
}

function startAutoSlide() {
  autoSlideTimer = setInterval(next, 4500);
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function initActiveNav() {
  const sections = document.querySelectorAll("main section, footer");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        links.forEach((link) => {
          const matches = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", matches);
        });
      });
    },
    {
      threshold: 0.45,
      rootMargin: "-20% 0px -30% 0px"
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initNavBehavior() {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

window.addEventListener("load", () => {
  preloader.classList.add("hide");
});

themeToggle.addEventListener("click", () => {
  const current = htmlRoot.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

prevSlide.addEventListener("click", prev);
nextSlide.addEventListener("click", next);

// Touch swipe support for mobile slider interactions.
let touchStartX = 0;
let touchEndX = 0;
sliderTrack.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

sliderTrack.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  if (touchEndX < touchStartX - 40) next();
  if (touchEndX > touchStartX + 40) prev();
});

initTheme();
createSlider();
createWalkthroughList();
startAutoSlide();
initScrollReveal();
initActiveNav();
initNavBehavior();
