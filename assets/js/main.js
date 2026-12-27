/* Reckon Cook — site behaviour */
(function () {
  "use strict";

  /* ── CONTACT CONFIG ─────────────────────────────────────────────
     Set ONE of these and every enquiry form will deliver for real.
     whatsapp : digits only with country code, e.g. "919876543210"
     email    : e.g. "hello@reckoncook.com"
     Leave both empty and the form will say it is not wired yet.  */
  var CONTACT = { whatsapp: "", email: "" };

  /* ---------- rotating headline ---------- */
  var lines = document.querySelectorAll("#rotator .rot-line");
  if (lines.length) {
    var idx = 0;
    lines[0].classList.add("active");
    setInterval(function () {
      lines[idx].classList.remove("active");
      idx = (idx + 1) % lines.length;
      lines[idx].classList.add("active");
    }, 3200);
  }

  /* ---------- header shadow on scroll ---------- */
  var header = document.getElementById("header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  /* ---------- products carousel ---------- */
  var track = document.getElementById("carTrack");
  if (track) {
    var step = function () { return Math.max(270, track.clientWidth * 0.6); };
    document.getElementById("carNext").addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });
    document.getElementById("carPrev").addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });
  }

  /* ---------- modals ---------- */
  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var first = m.querySelector("input,select,textarea,button");
    if (first) setTimeout(function () { first.focus(); }, 40);
  }
  function closeModal(m) {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-open-enquiry]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal("enquiryModal");
    });
  });
  document.querySelectorAll("[data-view-product]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var card = btn.closest(".product-card");
      var m = document.getElementById("productModal");
      if (card && m && card.dataset.name) {
        var d = card.dataset;
        var img = m.querySelector(".mp-media img");
        if (img && d.img) { img.src = d.img; img.alt = "Reckon Cook " + d.name + " 100 g"; }
        var box = m.querySelector(".modal-product");
        if (box) box.setAttribute("aria-label", d.name + " details");
        var t = m.querySelector(".mp-body h3");
        if (t) t.textContent = d.name;
        var s = m.querySelector(".mp-sub");
        if (s) s.textContent = d.sub || "";
        var p = m.querySelector(".mp-desc");
        if (p) p.textContent = d.desc || "";
      }
      openModal("productModal");
    });
  });
  document.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", function () {
      closeModal(el.closest(".modal"));
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach(closeModal);
    }
  });

  /* ---------- enquiry forms ---------- */
  function collect(form) {
    var fd = new FormData(form);
    return {
      name: (fd.get("name") || "").trim(),
      phone: (fd.get("phone") || "").trim(),
      email: (fd.get("email") || "").trim(),
      city: (fd.get("city") || "").trim(),
      purpose: (fd.get("purpose") || "").trim(),
      message: (fd.get("message") || "").trim()
    };
  }
  function compose(d) {
    return (
      "New enquiry from reckoncook website\n" +
      "Name: " + d.name + "\n" +
      "Phone: " + d.phone + "\n" +
      (d.email ? "Email: " + d.email + "\n" : "") +
      (d.city ? "City: " + d.city + "\n" : "") +
      "Purpose: " + d.purpose + "\n" +
      (d.message ? "Message: " + d.message : "")
    );
  }
  function wire(form, statusEl) {
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = collect(form);
      statusEl.className = "form-status";
      if (!d.name || !d.phone) {
        statusEl.textContent = "Please add your name and phone number.";
        statusEl.classList.add("err");
        return;
      }
      var text = compose(d);
      if (CONTACT.whatsapp) {
        window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
        statusEl.textContent = "Opening WhatsApp — just press send.";
        statusEl.classList.add("ok");
      } else if (CONTACT.email) {
        window.location.href = "mailto:" + CONTACT.email +
          "?subject=" + encodeURIComponent("Website enquiry — " + d.purpose) +
          "&body=" + encodeURIComponent(text);
        statusEl.textContent = "Opening your mail app — just press send.";
        statusEl.classList.add("ok");
      } else {
        statusEl.textContent = "Enquiry ready, but no number is connected yet. Set CONTACT.whatsapp or CONTACT.email in assets/js/main.js.";
        statusEl.classList.add("err");
      }
    });
  }
  wire(document.getElementById("enquiryForm"), document.getElementById("enquiryStatus"));
  wire(document.getElementById("pageForm"), document.getElementById("formStatus"));

  /* ---------- year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
