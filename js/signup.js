/* ============================================================
   BRICKS ACADEMY — Email capture (light home page)
   ============================================================ */
(() => {
  "use strict";

  /*
    Connect the forms to your email tool (Formspree, Kit/ConvertKit, Beehiiv,
    Mailchimp, Skool, etc.) by pasting its action URL below. Emails are POSTed
    as form data with an `email` field. Used by index.html (webinar.html uses WebinarJam).

    Leave `endpoint` empty while testing: signups are still validated and stored
    in this browser's localStorage under `bricks-free-training`.
  */
  const SIGNUP = {
    endpoint: "",
    // Optional: URL of the free training / webinar to reveal after signup.
    trainingUrl: "",
    storageKey: "bricks-free-training",
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- year ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- signup form ---------- */
  const form = $("#signup-form");
  const emailInput = $("#email");
  const errorEl = $("#email-error");
  const doneEl = $("#signup-done");
  const submitBtn = $("#signup-submit");
  const trainingLink = $("[data-training-link]");
  const submitLabel = submitBtn ? submitBtn.textContent : "";

  if (!form || !emailInput || !errorEl || !doneEl || !submitBtn) return;

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

  const showError = (message) => {
    errorEl.textContent = message;
    errorEl.hidden = false;
    emailInput.setAttribute("aria-invalid", "true");
  };

  const clearError = () => {
    errorEl.hidden = true;
    emailInput.removeAttribute("aria-invalid");
  };

  const storeLocally = (email) => {
    try {
      const list = JSON.parse(localStorage.getItem(SIGNUP.storageKey) || "[]");
      const entries = Array.isArray(list) ? list : [];
      entries.push({ email, at: new Date().toISOString() });
      localStorage.setItem(SIGNUP.storageKey, JSON.stringify(entries));
    } catch {
      /* storage can be blocked in private mode — the endpoint still gets the lead */
    }
  };

  const showSuccess = (email) => {
    const emailSlot = $("[data-signup-email]", doneEl);
    if (emailSlot) emailSlot.textContent = email;
    if (trainingLink) {
      if (SIGNUP.trainingUrl) {
        trainingLink.href = SIGNUP.trainingUrl;
        trainingLink.hidden = false;
      } else {
        trainingLink.hidden = true;
      }
    }
    form.hidden = true;
    doneEl.hidden = false;
    doneEl.focus({ preventScroll: false });
  };

  emailInput.addEventListener("input", () => {
    if (!errorEl.hidden) clearError();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!email) {
      showError("Please enter your email address.");
      emailInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      showError("Please enter a valid email address.");
      emailInput.focus();
      return;
    }
    clearError();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    try {
      if (SIGNUP.endpoint) {
        const body = new FormData();
        body.append("email", email);
        const response = await fetch(SIGNUP.endpoint, {
          method: "POST",
          body,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error(`Signup failed (${response.status})`);
      }
      storeLocally(email);
      showSuccess(email);
    } catch (error) {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
      showError("Something went wrong on our end. Please try again.");
    }
  });

  /* ---------- reset (use a different email) ---------- */
  $$("[data-signup-reset]").forEach((btn) =>
    btn.addEventListener("click", () => {
      doneEl.hidden = true;
      form.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
      emailInput.value = "";
      clearError();
      emailInput.focus();
    })
  );
})();
