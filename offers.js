// Set this to the full HTTPS URL once an offer provider is ready.
const OFFER_DESTINATION = "https://apptrck.net/cl/i/m5nrq4";

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
const mobile = window.matchMedia("(max-width: 768px)");

function setMenu(open) {
  navigation.classList.toggle("menu-open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setMenu(false);
}

syncMenu();
mobile.addEventListener("change", syncMenu);
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!mobile.matches || !link) return;

  setMenu(false);
  const section = document.getElementById(link.hash.slice(1));
  if (section) {
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  }
});

document.addEventListener("click", (event) => {
  if (mobile.matches && menu.getAttribute("aria-expanded") === "true" &&
      !navigation.contains(event.target) && !menu.contains(event.target)) {
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

function getOfferUrl() {
  try {
    const url = new URL(OFFER_DESTINATION);
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

const destination = getOfferUrl();
const dialog = document.querySelector("#offer-dialog");
const offerLink = document.querySelector("#offer-link");

if (destination) {
  document.querySelector("#availability").textContent =
    "Choose a Moola amount to open the provider’s list. Availability and eligibility depend on the provider’s terms.";
  document.querySelector(".hero-cta").href = destination.href;
  offerLink.href = destination.href;
  offerLink.hidden = false;
}

document.querySelector(".rewards").addEventListener("click", (event) => {
  const claim = event.target.closest("[data-amount]");
  if (!claim) return;

  if (destination) {
    window.location.assign(destination.href);
    return;
  }

  document.querySelector("#offer-title").textContent = claim.dataset.amount + " Moola";
  document.querySelector("#offer-status").textContent = destination
    ? "Continue to review qualifying offers. Eligibility and successful verification determine whether a reward is available."
    : "Offers are currently unavailable. Check back when an offer provider has been connected.";
  dialog.showModal();
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll(".reward, .steps li, .features, .faq").forEach((element) => observer.observe(element));
}
