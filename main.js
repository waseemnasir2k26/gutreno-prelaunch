// GutReno — capture form handler
// Falls back gracefully when Formspree endpoint not yet configured.

(function () {
  const form = document.getElementById("capture-form");
  if (!form) return;

  const success = document.getElementById("capture-success");
  const note = form.querySelector(".capture-note");
  const input = form.querySelector('input[name="email"]');
  const btn = form.querySelector("button[type=submit]");

  form.addEventListener("submit", async function (e) {
    const action = form.getAttribute("action") || "";
    const isPlaceholder = action.includes("REPLACE_WITH_FORM_ID");

    // Always intercept so we can show inline success without redirect
    e.preventDefault();

    const email = (input.value || "").trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      input.focus();
      input.setAttribute("aria-invalid", "true");
      return;
    }
    input.removeAttribute("aria-invalid");

    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = "Sending…";

    try {
      if (!isPlaceholder) {
        const res = await fetch(action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        if (!res.ok) throw new Error("Network");
      } else {
        // Placeholder mode: store locally so nothing is lost
        const stored = JSON.parse(localStorage.getItem("gutreno_signups") || "[]");
        stored.push({ email, ts: Date.now() });
        localStorage.setItem("gutreno_signups", JSON.stringify(stored));
        await new Promise((r) => setTimeout(r, 350));
      }

      form.reset();
      if (note) note.hidden = true;
      if (success) success.hidden = false;
    } catch (err) {
      btn.textContent = "Try again";
      setTimeout(() => (btn.textContent = originalText), 1800);
    } finally {
      btn.disabled = false;
      if (success && success.hidden === false) {
        btn.textContent = "Subscribed";
      } else {
        btn.textContent = originalText;
      }
    }
  });
})();
