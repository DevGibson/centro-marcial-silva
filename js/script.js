const menuButton = document.querySelector(".menu-button");
const navMenu = document.querySelector(".nav-menu");

menuButton.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  const isMenuOpen = navMenu.classList.contains("active");

  menuButton.setAttribute("aria-expanded", isMenuOpen);
});

const menuLinks = document.querySelectorAll(".nav-menu a");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const philosophyTabs = document.querySelectorAll(".philosophy-tab");
const philosophyPanels = document.querySelectorAll(".philosophy-panel");

philosophyTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedPrinciple = tab.dataset.principle;

    philosophyTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    philosophyPanels.forEach((panel) => {
      panel.classList.remove("active");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    document.getElementById(selectedPrinciple).classList.add("active");
  });
});

/* ------------------------------ */
/*       FORMULÁRIO DE CONTATO     */
/* ------------------------------ */
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();

    formData.set("name", name);
    formData.set("email", email);
    formData.set("subject", subject);
    formData.set("message", message);
    formData.set("_subject", `Contato pelo site - ${subject}`);

    const submitButton = contactForm.querySelector(".contact-submit");

    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";

    formFeedback.textContent = "";
    formFeedback.classList.remove("success", "error");

    try {
      const response = await fetch("https://formspree.io/f/xkjrdbyr", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok) {
        formFeedback.textContent = `Mensagem enviada com sucesso! Obrigado pelo contato, ${name}.`;

        formFeedback.classList.add("success");

        contactForm.reset();
      } else {
        const errorMessage = result.errors
          ? result.errors.map((error) => error.message).join(" ")
          : "Não foi possível enviar sua mensagem. Tente novamente.";

        formFeedback.textContent = errorMessage;
        formFeedback.classList.add("error");
      }
    } catch (error) {
      formFeedback.textContent =
        "Não foi possível conectar ao serviço. Verifique sua conexão e tente novamente.";

      formFeedback.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Enviar mensagem";
    }
  });
}
