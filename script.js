window.dataLayer = window.dataLayer || [];

(function () {
  "use strict";

  // Interactive storefront language preview
  var previewData = {
    en: {
      url: "northloom.shop/products/linen-tote",
      badge: "Bestseller",
      title: "Everyday Linen Tote",
      price: "$48",
      desc: "Heavyweight washed linen bag made for daily errands and weekend travel.",
      cta: "Add to cart",
      status: "Synced across 30 languages",
      hreflang: 'hreflang="en"',
    },
    fr: {
      url: "northloom.shop/fr/products/linen-tote",
      badge: "Meilleure vente",
      title: "Cabas en lin quotidien",
      price: "45 €",
      desc: "Sac en lin lavé épais, pensé pour vos courses et vos week-ends.",
      cta: "Ajouter au panier",
      status: "Traduit en 1 clic · Français",
      hreflang: 'hreflang="fr"',
    },
    de: {
      url: "northloom.shop/de/products/linen-tote",
      badge: "Bestseller",
      title: "Leinen-Shopper Alltag",
      price: "45 €",
      desc: "Robuste Tasche aus gewaschenem Leinen für Alltag und Wochenendtrip.",
      cta: "In den Warenkorb",
      status: "Mit 1 Klick übersetzt · Deutsch",
      hreflang: 'hreflang="de"',
    },
    es: {
      url: "northloom.shop/es/products/linen-tote",
      badge: "Más vendido",
      title: "Bolso de lino diario",
      price: "45 €",
      desc: "Bolso de lino lavado resistente para tus recados y escapadas de fin de semana.",
      cta: "Añadir al carrito",
      status: "Traducido en 1 clic · Español",
      hreflang: 'hreflang="es"',
    },
    ja: {
      url: "northloom.shop/ja/products/linen-tote",
      badge: "人気商品",
      title: "エブリデイ リネントート",
      price: "¥7,400",
      desc: "毎日のお買い物にも週末の旅行にも使える、厚手のウォッシュドリネンバッグ。",
      cta: "カートに追加",
      status: "ワンクリック翻訳 · 日本語",
      hreflang: 'hreflang="ja"',
    },
  };

  var langButtons = document.querySelectorAll(".lang-pill");
  var urlEl = document.getElementById("preview-url");
  var badgeEl = document.getElementById("preview-badge");
  var titleEl = document.getElementById("preview-title");
  var priceEl = document.getElementById("preview-price");
  var descEl = document.getElementById("preview-desc");
  var ctaEl = document.getElementById("preview-cta");
  var statusEl = document.getElementById("preview-status");
  var hreflangEl = document.getElementById("preview-hreflang");

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var code = button.getAttribute("data-lang");
      var entry = previewData[code];
      if (!entry) return;

      langButtons.forEach(function (btn) {
        var active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      urlEl.textContent = entry.url;
      badgeEl.textContent = entry.badge;
      titleEl.textContent = entry.title;
      priceEl.textContent = entry.price;
      descEl.textContent = entry.desc;
      ctaEl.textContent = entry.cta;
      statusEl.textContent = entry.status;
      hreflangEl.textContent = entry.hreflang;
    });
  });

  // Focus name input when clicking pricing CTA
  var pricingCta = document.getElementById("pricing-cta");
  var nameInput = document.getElementById("full-name");
  if (pricingCta && nameInput) {
    pricingCta.addEventListener("click", function () {
      window.setTimeout(function () {
        nameInput.focus({ preventScroll: true });
      }, 350);
    });
  }

  // Signup form validation & dataLayer event
  var form = document.getElementById("signup-form");
  var emailInput = document.getElementById("email");
  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var successBox = document.getElementById("signup-success");
  var successMessage = document.getElementById("success-message");
  var resetBtn = document.getElementById("reset-form-btn");

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      input.setAttribute("aria-invalid", "false");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function validateName() {
    var value = nameInput.value.trim();
    if (!value) {
      setFieldError(nameInput, nameError, "Please enter your name.");
      return false;
    }
    setFieldError(nameInput, nameError, "");
    return true;
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (!value || !emailPattern.test(value)) {
      setFieldError(
        emailInput,
        emailError,
        "Please enter a valid email address."
      );
      return false;
    }
    setFieldError(emailInput, emailError, "");
    return true;
  }

  if (form) {
    nameInput.addEventListener("input", function () {
      if (nameInput.getAttribute("aria-invalid") === "true") {
        validateName();
      }
    });

    emailInput.addEventListener("input", function () {
      if (emailInput.getAttribute("aria-invalid") === "true") {
        validateEmail();
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var isNameValid = validateName();
      var isEmailValid = validateEmail();

      if (!isNameValid) {
        nameInput.focus();
        return;
      }
      if (!isEmailValid) {
        emailInput.focus();
        return;
      }

      var submittedName = nameInput.value.trim();
      var submittedEmail = emailInput.value.trim();

      window.dataLayer.push({event: "generate_lead", plan: "starter"});

      successMessage.textContent =
        "Thanks, " +
        submittedName +
        ". We've sent your Starter setup link to " +
        submittedEmail +
        ".";
      form.hidden = true;
      successBox.hidden = false;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      setFieldError(nameInput, nameError, "");
      setFieldError(emailInput, emailError, "");
      successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
})();
