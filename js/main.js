document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initInventoryFilter();
  initContactForm();
});

function initNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-nav");

  if (!navToggle || !siteNav) {
    return;
  }

  function setMenuState(isOpen) {
    siteNav.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.contains("open");
    setMenuState(!isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        setMenuState(false);
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      setMenuState(false);
    }
  });
}

function initInventoryFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const carCards = document.querySelectorAll(".car-card");

  if (!filterButtons.length || !carCards.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.toggle("active", btn === button);
      });

      carCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");

  if (!form) {
    return;
  }

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const statusEl = document.getElementById("form-status");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(errorEl, message) {
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const messageVal = messageInput ? messageInput.value.trim() : "";

    setFieldError(nameError, "");
    setFieldError(emailError, "");
    setFieldError(messageError, "");
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.className = "form-status";
    }

    if (nameVal.length < 2) {
      setFieldError(nameError, "Please enter your name (at least 2 characters).");
      isValid = false;
    }

    if (!emailPattern.test(emailVal)) {
      setFieldError(emailError, "Please enter a valid email address.");
      isValid = false;
    }

    if (messageVal.length < 10) {
      setFieldError(messageError, "Please enter a message of at least 10 characters.");
      isValid = false;
    }

    if (!isValid) {
      if (statusEl) {
        statusEl.textContent = "Please fix the highlighted fields above.";
        statusEl.classList.add("error");
      }
      return;
    }

    if (statusEl) {
      statusEl.textContent = "Thank you! Your message has been prepared for our team.";
      statusEl.classList.add("success");
    }
    form.reset();
  });
}