const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* Menu mobile */
const toggle = $("#toggle"), links = $("#links");
const setMenu = open => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "✕" : "☰";
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

addEventListener("scroll", () => $("header").classList.toggle("scrolled", scrollY > 10), { passive: true });
$("#year").textContent = new Date().getFullYear();

/* Bouton « commander » sur mobile : masqué en haut de page et près du formulaire */
const dock = $(".dock");
const placeDock = () => {
  const top = $("#contact").getBoundingClientRect().top;
  const phone = $(".phone-frame").getBoundingClientRect();
  dock.classList.toggle("off", scrollY < 500 || top < innerHeight || (phone.top < innerHeight && phone.bottom > 0));
};
addEventListener("scroll", placeDock, { passive: true });
placeDock();

/* Apparition au défilement (sans JavaScript, tout reste visible) */
$$(".tile,.step,.pricebox,.formbox,.darkbox,.section .head").forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.remove("wait"); observer.unobserve(en.target); }
  }), { rootMargin: "0px 0px -40px" });
  $$(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait"); observer.observe(el); }
  });
}

/* Formulaire. La réponse du script Google n'est pas lisible depuis cette page :
   on n'affirme donc jamais que la demande a été reçue. */
const form = $("#contactForm"), frame = $("#formsubmit-frame"), hint = $("#hint");
const submit = form.querySelector('[type="submit"]');
let pending = null;
const done = message => {
  clearTimeout(pending); pending = null;
  submit.disabled = false; submit.textContent = "Envoyer ma demande par e-mail ↗";
  hint.textContent = message;
};
form.addEventListener("submit", () => {
  $("#confirmationValue").value = $("#confirmationEmail").checked ? "yes" : "no";
  submit.disabled = true; submit.textContent = "Envoi en cours…"; hint.textContent = "Envoi de votre demande…";
  pending = setTimeout(() => done("Le service d'envoi ne répond pas. Vérifiez votre connexion, ou copiez votre demande pour nous la transmettre autrement."), 15000);
});
frame.addEventListener("load", () => {
  if (pending) done("Demande envoyée au service de messagerie. Cette page ne peut pas vérifier sa réception : sans réponse de notre part, renvoyez-la ou copiez-la pour nous la transmettre. Si vous avez demandé une confirmation, regardez aussi dans vos courriers indésirables (spams).");
});
$("#sendWhatsApp").addEventListener("click", () => {
  if (!form.reportValidity()) return;
  const v = id => $("#" + id).value.trim();
  const message = `Bonjour MenuClair, je souhaite commander des cartes MenuClair.\n\nPrénom : ${v("name")}\nÉtablissement : ${v("place")}\nE-mail : ${v("email")}\nNombre de cartes : ${v("quantity")}\nMenu : ${v("details") || "À définir"}`;
  const url = "https://wa.me/32493931516?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
});
$("#copy").addEventListener("click", async () => {
  if (!form.reportValidity()) return;
  const v = id => $("#" + id).value.trim();
  const text = `Commande MenuClair\n\nPrénom : ${v("name")}\nÉtablissement : ${v("place")}\nE-mail : ${v("email")}\nNombre de cartes : ${v("quantity")}\nMenu : ${v("details") || "à définir"}`;
  try { await navigator.clipboard.writeText(text); hint.textContent = "Demande copiée. Elle n'a pas été envoyée : collez-la dans le message de votre choix."; }
  catch { window.prompt("Copiez votre demande :", text); }
});
