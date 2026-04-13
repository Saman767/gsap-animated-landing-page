
// NAV ANIMATION
gsap.from(".nav", {
  y: -100,
  duration: 1,
  delay: 0.3
});

// NAV LINKS ANIMATION
gsap.from(".nav-links li", {
  y: -30,
  opacity: 0,
  stagger: 0.2,
  delay: 1,
  duration: 0.4
});


// HERO TEXT ANIMATION
gsap.from(".content", {
  x: -100,
  opacity: 0,
  duration: 1,
  delay: 0.8,
  ease: "power3.out"
});

// HERO IMAGE ANIMATION
gsap.from(".illustration img", {
  x: 100,
  opacity: 0,
  duration: 1,
  delay: 1,
  ease: "power3.out"
});


// MARQUEE SCROLL EFFECT
window.addEventListener("wheel", function (dets) {

  if (dets.deltaY > 0) {
    gsap.to(".marque", {
      x: "-100%",
      ease: "none",
      duration: 2,
      repeat: -1
    });
  } else {
    gsap.to(".marque", {
      x: "0%",
      ease: "none",
      duration: 2,
      repeat: -1
    });
  }

});


// CUSTOM CURSOR
const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.5,
    ease: "power2.out"
  });
});


// SCRAMBLE TEXT FUNCTION
function scrambleText(el, finalText) {
  const chars = "!@#$%^&*1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let iterations = 0;

  const interval = setInterval(() => {
    el.innerText = finalText
      .split("")
      .map((char, i) => {
        if (i < iterations) return finalText[i];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    iterations += 1 / 3;

    if (iterations >= finalText.length) {
      clearInterval(interval);
      el.innerText = finalText;
    }
  }, 25);
}


// SCROLL TRIGGER
gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.create({
  trigger: ".section-subtext",
  start: "top 70%",
  onEnter: () => {
    const el = document.querySelector(".scramble-text");
    scrambleText(el, "Driving your success with expert solutions");
  }
});

// 💅 SELECT ELEMENTS
const openBtn = document.querySelector(".content button"); // Get Started
const modal = document.querySelector(".modal");
const loginBtn = document.querySelector(".form-box button"); // Login button
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');


// 💥 OPEN MODAL
openBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});


// 💥 CLOSE WHEN CLICK OUTSIDE FORM
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});


// 💥 LOGIN FUNCTION
loginBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // ❌ empty check
  if (!email || !password) {
    alert("Please fill all fields 😤");
    return;
  }

  // 💾 check localStorage
  const savedUser = JSON.parse(localStorage.getItem("user"));

  // ⚠️ already logged in check
  if (savedUser && savedUser.email === email && savedUser.password === password) {
    alert("⚠️ You are already logged in");
    modal.classList.add("hidden");
    return;
  }

  // 💾 save user
  localStorage.setItem(
    "user",
    JSON.stringify({ email, password })
  );

  // ✨ get username from email
  const username = email.split("@")[0];

  alert(`Hey ${username} 👋 you are logged in!`);

  // ❌ close modal
  modal.classList.add("hidden");

  // 🧹 clear inputs
  emailInput.value = "";
  passwordInput.value = "";
});