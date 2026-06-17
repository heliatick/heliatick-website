(function () {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }

  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  const form = document.getElementById("contact-form");
  const cfg = window.HELIATICK_CONFIG || {};
  if (form && cfg.formSubmitUrl) {
    form.action = cfg.formSubmitUrl;
    const next = document.getElementById("form-next");
    if (next && cfg.siteUrl) {
      next.value = cfg.siteUrl.replace(/\/$/, "") + "/thank-you.html";
    }
  }

  const params = new URLSearchParams(window.location.search);
  const sent = document.getElementById("form-success");
  if (sent && params.get("sent") === "1") {
    sent.hidden = false;
  }
})();
