import "./style.css";

/* Sticky header shadow */
const header = document.querySelector("[data-header]");
const onScroll = () => {
  header?.classList.toggle("is-stuck", window.scrollY > 12);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Mobile navigation */
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#nav");

const closeNav = () => {
  nav?.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Open menu");
};

toggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(Boolean(open)));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

/* Reveal on scroll */
const revealables = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  revealables.forEach((el) => observer.observe(el));
} else {
  revealables.forEach((el) => el.classList.add("is-visible"));
}

/* Opening hours: highlight today and show open/closed now */
const schedule = {
  0: [11 * 60, 16 * 60],
  1: null,
  2: [10 * 60, 19 * 60],
  3: [10 * 60, 19 * 60],
  4: [10 * 60, 20 * 60],
  5: [9 * 60, 20 * 60],
  6: [9 * 60, 18 * 60],
};

const now = new Date();
const today = now.getDay();
const minutesNow = now.getHours() * 60 + now.getMinutes();

document.querySelectorAll("[data-hours] li").forEach((row) => {
  if (Number(row.dataset.day) === today) row.classList.add("is-today");
});

const openState = document.querySelector("[data-open-state]");
if (openState) {
  const hours = schedule[today];
  if (!hours) {
    openState.textContent = "Closed today";
    openState.classList.add("is-closed");
  } else if (minutesNow < hours[0]) {
    openState.textContent = "Opens later today";
    openState.classList.add("is-closed");
  } else if (minutesNow > hours[1]) {
    openState.textContent = "Closed for today";
    openState.classList.add("is-closed");
  } else {
    openState.textContent = "Open now";
  }
}

/* Date label in the booking card */
const todayLabel = document.querySelector("[data-today]");
if (todayLabel) {
  todayLabel.textContent = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/* Time slot selection */
const slots = document.querySelectorAll("[data-slots] .slot:not(.is-taken)");
const hint = document.querySelector("[data-booking-hint]");

slots.forEach((slot) => {
  slot.addEventListener("click", () => {
    slots.forEach((other) => other.classList.remove("is-selected"));
    slot.classList.add("is-selected");
    if (hint) {
      const time = slot.childNodes[0]?.textContent?.trim() ?? "";
      hint.textContent = `${time} held for you — call or text the shop to confirm.`;
    }
  });
});

/* Footer year */
const year = document.querySelector("[data-year]");
if (year) year.textContent = String(now.getFullYear());
