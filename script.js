const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const email = contactForm.dataset.email.trim();
    if (!email) {
      const values = new FormData(contactForm);
      const message = `${values.get("name")} (${values.get("email")})\n\n${values.get("message")}`;
      try {
        await navigator.clipboard.writeText(message);
        formStatus.textContent = "Adresa magazinului nu este configurată; mesajul a fost copiat și îl poți lipi în canalul tău preferat.";
        formStatus.className = "form-status is-success";
      } catch {
        formStatus.textContent = "Mesajul nu a fost trimis: adresa magazinului nu este configurată, iar copierea automată nu este disponibilă.";
        formStatus.className = "form-status is-error";
      }
      return;
    }

    const values = new FormData(contactForm);
    const subject = encodeURIComponent(`Mesaj AraFishing de la ${values.get("name")}`);
    const body = encodeURIComponent(`${values.get("message")}\n\nRăspuns la: ${values.get("email")}`);
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}`;
    formStatus.textContent = "Mesajul a fost pregătit în aplicația ta de e-mail.";
    formStatus.className = "form-status is-success";
  });
}
