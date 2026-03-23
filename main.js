const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

/* ************************outside click close****************************** */
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.remove("active");
  }
});


// ********************************************time********************************************

function updateDateTime() {
  const now = new Date();

  const options = {
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  const date = now.toLocaleDateString("en-GB", options);

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  const time = h + ":" + m + ":" + s;

  document.getElementById("datetime").textContent = date + " | " + time;
}

setInterval(updateDateTime, 1000);
updateDateTime();

// **********************home hero ****************************

const hero = document.querySelector(".hero-text");

window.addEventListener("load", () => {
  hero.classList.add("show");
});
// ************word animation **************

const services = [
  "SEO strategies",
  "Local SEO",
  "E-commerce SEO",
  "On Page SEO",
  "Off Page SEO",
  "Technical SEO",
];

let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  currentText = services[i];

  if (!isDeleting) {
    document.getElementById("typing").textContent = currentText.substring(
      0,
      j + 1,
    );
    j++;
    if (j === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    document.getElementById("typing").textContent = currentText.substring(
      0,
      j - 1,
    );
    j--;
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % services.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// ********************************•	Quick Statistics******************************************
const counters = document.querySelectorAll(".counter");
let started = false;

function runCounter() {
  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const speed = target / 100;

    function update() {
      count += speed;
      if (count < target) {
        counter.textContent = Math.floor(count);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target + "+";
      }
    }

    update();
  });
}

window.addEventListener("scroll", () => {
  const section = document.getElementById("stats");
  const top = section.getBoundingClientRect().top;
  const screen = window.innerHeight;

  if (top < screen - 100 && !started) {
    runCounter();
    started = true;
  }
});
// ********************************•	Quick Statistics noumbar grow******************************************
const boxes = document.querySelectorAll(".stat-box");

window.addEventListener("scroll", () => {
  boxes.forEach((box) => {
    const top = box.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (top < screen - 50) {
      box.classList.add("show");
    }
  });
});
// <!-- *************************************My Services (Short)*********************** -->
const serviceBoxes = document.querySelectorAll(".service-box");

window.addEventListener("scroll", () => {
  serviceBoxes.forEach((box, index) => {
    const top = box.getBoundingClientRect().top;

    if (top < window.innerHeight - 80) {
      setTimeout(() => {
        box.classList.add("show");
      }, index * 200);
    }
  });
});
// <!-- ******************Testimonials************ -->

const clients = [
  {
    name: "John Smith",
    review: "Great SEO service. My traffic increased fast.",
    img: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    name: "David Miller",
    review: "Ranking improved within weeks. Very professional.",
    img: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    name: "Michael Brown",
    review: "Helped my business grow online. Real results.",
    img: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    name: "Chris Evans",
    review: "High quality backlinks and strong strategy.",
    img: "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    name: "Daniel Lee",
    review: "Website performance improved a lot.",
    img: "https://randomuser.me/api/portraits/men/5.jpg"
  }
];

const container = document.getElementById("testContainer");

/* random unique show */
let used = [];

function getUniqueRandom() {
  let index;
  do {
    index = Math.floor(Math.random() * clients.length);
  } while (used.includes(index));

  used.push(index);
  return clients[index];
}

/* show 3 client */
for (let i = 0; i < 3; i++) {
  const data = getUniqueRandom();

  const box = document.createElement("div");
  box.classList.add("test-box");

  box.innerHTML = `
    <img src="${data.img}" alt="">
    <p>"${data.review}"</p>
    <h4>${data.name}</h4>
  `;

  container.appendChild(box);
}

// <!-- *********************************************Latest Blog/Case Study************************************** -->


const blogs = document.querySelectorAll(".blog-box");

window.addEventListener("scroll", () => {
  blogs.forEach((box, index) => {
    const top = box.getBoundingClientRect().top;

    if (top < window.innerHeight - 80) {
      setTimeout(() => {
        box.classList.add("show");
      }, index * 150);
    }
  });
});
