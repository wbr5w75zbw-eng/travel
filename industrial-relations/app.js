/* ============================================================
   Industrial Relations Advisory — site behaviour
   Single IIFE. No modules, no dependencies. Runs from file://.
   Reads window.IR_FIRM (data/firm.js) and window.CONFIG
   (config.local.js, gitignored).
   ============================================================ */

(function () {
  "use strict";

  var FIRM = window.IR_FIRM;
  if (!FIRM) {
    console.error("IR: data/firm.js did not load — nothing to render.");
    return;
  }

  var WEB3FORMS_KEY = (window.CONFIG && window.CONFIG.WEB3FORMS_ACCESS_KEY) || "YOUR_WEB3FORMS_KEY_HERE";
  var WEB3FORMS_CONFIGURED = WEB3FORMS_KEY && WEB3FORMS_KEY !== "YOUR_WEB3FORMS_KEY_HERE";
  var STORAGE_KEY = "ir_enquiries";

  /* ---------- helpers ---------------------------------------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  var ICONS = {
    shield: '<path d="M12 3l7 3v5.5c0 4.3-2.9 8.2-7 9.5-4.1-1.3-7-5.2-7-9.5V6l7-3z"/>',
    scale:  '<path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6h6l-3-6zm14 0l-3 6h6l-3-6z"/>',
    chart:  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    users:  '<path d="M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a3 3 0 100 6 3 3 0 000-6zm13 13v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>',
    book:   '<path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 01-3-3V4zm0 0v13m14 3H7"/>',
    clock:  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'
  };

  function icon(name) {
    var path = ICONS[name] || ICONS.shield;
    return '<svg class="vp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
           'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
           path + '</svg>';
  }

  /* ---------- identity + contact ------------------------------ */

  function fillIdentity() {
    $$("[data-firm]").forEach(function (node) {
      var key = node.getAttribute("data-firm");
      if (key === "positioning") { node.textContent = FIRM.identity.positioning; return; }
      if (key === "positioning-title") {
        node.innerHTML = esc(FIRM.identity.heroLead || FIRM.identity.tagline) +
                         (FIRM.identity.heroEm ? ' <em>' + esc(FIRM.identity.heroEm) + '</em>' : "");
        return;
      }
      if (FIRM.identity[key] != null) node.textContent = FIRM.identity[key];
    });

    document.title = FIRM.identity.name + " — IR counsel for Malaysian employers";
  }

  function fillContact() {
    var c = FIRM.contact;

    [["contactEmail", "footerEmail"], ["contactPhone", "footerPhone"]].forEach(function (pair) {
      var isEmail = pair[0] === "contactEmail";
      pair.forEach(function (id) {
        var a = document.getElementById(id);
        if (!a) return;
        a.textContent = isEmail ? c.email : c.phone;
        a.href = isEmail ? "mailto:" + c.email : "tel:" + c.phone.replace(/[^\d+]/g, "");
      });
    });

    var wa = document.getElementById("contactWhatsapp");
    if (wa) wa.href = "https://wa.me/" + String(c.whatsapp).replace(/\D/g, "");

    ["contactAddress", "footerAddress"].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.innerHTML = c.addressLines.map(esc).join("<br />");
    });

    var hours = document.getElementById("contactHours");
    if (hours) hours.textContent = c.hours;

    var year = document.getElementById("footerYear");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- section renderers ------------------------------- */

  function renderStats() {
    var row = document.getElementById("statsRow");
    if (!row) return;
    row.innerHTML = FIRM.stats.map(function (s) {
      return '<div class="stat">' +
               '<span class="stat-value">' + esc(s.value) + '</span>' +
               '<span class="stat-label">' + esc(s.label) + '</span>' +
             '</div>';
    }).join("");
  }

  function renderValue() {
    var grid = document.getElementById("valueGrid");
    if (!grid) return;
    grid.innerHTML = FIRM.valueProps.map(function (v) {
      return '<article class="value-card reveal">' +
               '<div class="vp-icon-wrap">' + icon(v.icon) + '</div>' +
               '<h3 class="value-title">' + esc(v.title) + '</h3>' +
               '<p class="value-body">' + esc(v.body) + '</p>' +
             '</article>';
    }).join("");
  }

  function renderServices() {
    var grid = document.getElementById("serviceGrid");
    if (!grid) return;
    grid.innerHTML = FIRM.services.map(function (s) {
      return '<article class="service-card reveal" data-service="' + esc(s.id) + '" tabindex="0" role="button" ' +
             'aria-label="' + esc(s.title) + ' — open details">' +
               '<span class="service-number">' + esc(s.number) + '</span>' +
               '<h3 class="service-title">' + esc(s.title) + '</h3>' +
               '<p class="service-summary">' + esc(s.summary) + '</p>' +
               '<span class="service-more">Details <span aria-hidden="true">&rarr;</span></span>' +
             '</article>';
    }).join("");

    function open(node) { openServiceModal(node.getAttribute("data-service"), node); }

    $$(".service-card", grid).forEach(function (card) {
      card.addEventListener("click", function () { open(card); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(card); }
      });
    });
  }

  function renderApproach() {
    var list = document.getElementById("approachList");
    if (!list) return;
    list.innerHTML = FIRM.approach.map(function (a) {
      return '<li class="approach-item reveal">' +
               '<span class="approach-step">' + esc(a.step) + '</span>' +
               '<div><h3 class="approach-title">' + esc(a.title) + '</h3>' +
               '<p class="approach-body">' + esc(a.body) + '</p></div>' +
             '</li>';
    }).join("");
  }

  function renderSectors() {
    var grid = document.getElementById("sectorGrid");
    if (!grid) return;
    grid.innerHTML = FIRM.sectors.map(function (s) {
      return '<div class="sector-card reveal">' +
               '<h4>' + esc(s.name) + '</h4>' +
               '<p>' + esc(s.note) + '</p>' +
             '</div>';
    }).join("");
  }

  function renderTeam() {
    var grid = document.getElementById("teamGrid");
    if (!grid) return;
    grid.innerHTML = FIRM.team.map(function (m) {
      return '<article class="team-card reveal">' +
               '<div class="team-head">' +
                 '<span class="team-avatar" aria-hidden="true">' + esc(m.initials) + '</span>' +
                 '<div>' +
                   '<h3 class="team-name">' + esc(m.name) + '</h3>' +
                   '<p class="team-role">' + esc(m.role) + '</p>' +
                   '<p class="team-years">' + esc(m.years) + ' in industrial relations</p>' +
                 '</div>' +
               '</div>' +
               '<p class="team-bio">' + esc(m.bio) + '</p>' +
               '<ul class="team-focus">' +
                 m.focus.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join("") +
               '</ul>' +
               '<ul class="team-creds">' +
                 m.creds.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") +
               '</ul>' +
             '</article>';
    }).join("");
  }

  function renderMatters() {
    var grid = document.getElementById("matterGrid");
    if (!grid) return;
    grid.innerHTML = FIRM.matters.map(function (m) {
      return '<article class="matter-card reveal">' +
               '<div class="matter-meta">' +
                 '<span class="matter-sector">' + esc(m.sector) + '</span>' +
                 '<span class="matter-tag">' + esc(m.tag) + '</span>' +
               '</div>' +
               '<h3 class="matter-title">' + esc(m.title) + '</h3>' +
               '<p class="matter-body">' + esc(m.body) + '</p>' +
             '</article>';
    }).join("");
  }

  function renderInsights() {
    var list = document.getElementById("insightList");
    var asAt = document.getElementById("insightsAsAt");
    if (asAt) asAt.textContent = FIRM.insights.asAt;
    if (!list) return;
    list.innerHTML = FIRM.insights.items.map(function (i) {
      return '<article class="insight-card reveal">' +
               '<h3 class="insight-title">' + esc(i.title) + '</h3>' +
               '<p class="insight-body">' + esc(i.body) + '</p>' +
             '</article>';
    }).join("");
  }

  function renderFaq() {
    var list = document.getElementById("faqList");
    if (!list) return;
    list.innerHTML = FIRM.faq.map(function (f, i) {
      return '<div class="faq-item reveal">' +
               '<button class="faq-q" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '">' +
                 '<span>' + esc(f.q) + '</span><span class="faq-icon" aria-hidden="true"></span>' +
               '</button>' +
               '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '" hidden>' +
                 '<p>' + esc(f.a) + '</p>' +
               '</div>' +
             '</div>';
    }).join("");

    $$(".faq-q", list).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(!open));
        panel.hidden = open;
        btn.closest(".faq-item").classList.toggle("is-open", !open);
      });
    });
  }

  /* ---------- service modal ----------------------------------- */

  var modal = document.getElementById("serviceModal");
  var lastFocused = null;

  function openServiceModal(id, trigger) {
    var svc = FIRM.services.filter(function (s) { return s.id === id; })[0];
    if (!svc || !modal) return;

    lastFocused = trigger || document.activeElement;

    $("#modalNumber").textContent = svc.number;
    $("#modalTitle").textContent = svc.title;
    $("#modalIntro").textContent = svc.detail.intro;
    $("#modalList").innerHTML = svc.detail.includes.map(function (i) {
      return "<li>" + esc(i) + "</li>";
    }).join("");
    $("#modalOutcome").textContent = svc.detail.outcome;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    $(".modal-close", modal).focus();
    $(".modal-panel", modal).scrollTop = 0;
  }

  function closeServiceModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (modal) {
    $$("[data-close-modal]", modal).forEach(function (node) {
      node.addEventListener("click", closeServiceModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeServiceModal();
    });
  }

  /* ---------- navigation -------------------------------------- */

  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    var header = document.getElementById("siteHeader");

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
      });
      $$("a", nav).forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Scrollspy
    var links = $$("#mainNav a[href^='#']");
    var sections = links.map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    }).filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { spy.observe(s); });
    }
  }

  /* ---------- reveal on scroll -------------------------------- */

  function initReveal() {
    var nodes = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- enquiry form ------------------------------------ */

  function fillSelect(id, options, placeholder) {
    var sel = document.getElementById(id);
    if (!sel) return;
    var html = placeholder ? '<option value="">' + esc(placeholder) + "</option>" : "";
    html += options.map(function (o) {
      return '<option value="' + esc(o) + '">' + esc(o) + "</option>";
    }).join("");
    sel.innerHTML = html;
  }

  function setError(inputId, message) {
    var node = document.querySelector('[data-error-for="' + inputId + '"]');
    var input = document.getElementById(inputId);
    if (node) node.textContent = message || "";
    if (input) {
      input.classList.toggle("has-error", Boolean(message));
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function readEnquiries() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch (e) { return []; }
  }

  function saveEnquiry(entry) {
    try {
      var all = readEnquiries();
      all.push(entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      return true;
    } catch (e) {
      return false;
    }
  }

  function initForm() {
    var form = document.getElementById("enquiryForm");
    if (!form) return;

    fillSelect("ef-headcount", FIRM.headcountOptions, "Select…");
    fillSelect("ef-topic", FIRM.enquiryTopics, "Select…");
    fillSelect("ef-urgency", FIRM.urgencyOptions, "Select…");

    var status = document.getElementById("formStatus");
    var submitBtn = document.getElementById("enquirySubmit");

    var REQUIRED = [
      ["ef-name", "Please tell us your name."],
      ["ef-company", "Please tell us which company you represent."],
      ["ef-email", "A work email is needed so we can reply."],
      ["ef-topic", "Please choose the closest topic."],
      ["ef-message", "A short outline helps us route your enquiry."]
    ];

    ["ef-name", "ef-company", "ef-email", "ef-topic", "ef-message", "ef-consent"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener("input", function () { setError(id, ""); });
      if (input) input.addEventListener("change", function () { setError(id, ""); });
    });

    function setStatus(text, kind) {
      if (!status) return;
      status.textContent = text;
      status.className = "form-status" + (kind ? " is-" + kind : "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Honeypot — a filled hidden field means a bot.
      if (form.website && form.website.value) return;

      var firstBad = null;

      REQUIRED.forEach(function (pair) {
        var input = document.getElementById(pair[0]);
        var empty = !input || !String(input.value).trim();
        setError(pair[0], empty ? pair[1] : "");
        if (empty && !firstBad) firstBad = input;
      });

      var email = document.getElementById("ef-email");
      if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        setError("ef-email", "That email address does not look right.");
        if (!firstBad) firstBad = email;
      }

      var consent = document.getElementById("ef-consent");
      if (consent && !consent.checked) {
        setError("ef-consent", "Please confirm you are happy for us to reply.");
        if (!firstBad) firstBad = consent;
      }

      if (firstBad) {
        setStatus("Please correct the highlighted fields.", "error");
        firstBad.focus();
        return;
      }

      var entry = {
        name:      form.name.value.trim(),
        role:      form.role.value.trim(),
        company:   form.company.value.trim(),
        headcount: form.headcount.value,
        email:     form.email.value.trim(),
        phone:     form.phone.value.trim(),
        topic:     form.topic.value,
        urgency:   form.urgency.value,
        message:   form.message.value.trim(),
        submittedAt: new Date().toISOString()
      };

      var stored = saveEnquiry(entry);

      if (!WEB3FORMS_CONFIGURED) {
        form.reset();
        setStatus(
          stored
            ? "Saved locally. Email delivery is not configured yet — set WEB3FORMS_ACCESS_KEY in config.local.js to have enquiries reach your inbox. In the meantime, please email or call us directly."
            : "Email delivery is not configured yet, and this browser blocked local storage. Please email or call us directly.",
          "notice"
        );
        return;
      }

      submitBtn.disabled = true;
      setStatus("Sending…", "pending");

      var payload = {
        access_key: WEB3FORMS_KEY,
        subject: "Website enquiry — " + entry.company + " (" + entry.topic + ")",
        from_name: FIRM.identity.name + " website",
        name: entry.name,
        role: entry.role,
        company: entry.company,
        headcount: entry.headcount,
        email: entry.email,
        phone: entry.phone,
        topic: entry.topic,
        urgency: entry.urgency,
        message: entry.message
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && data.success) {
            form.reset();
            setStatus("Thank you — your enquiry has been sent. We will respond within one working day.", "success");
          } else {
            setStatus("We could not send that. Please email or call us directly.", "error");
          }
        })
        .catch(function () {
          setStatus("Network error. Please email or call us directly.", "error");
        })
        .then(function () { submitBtn.disabled = false; });
    });
  }

  /* ---------- boot -------------------------------------------- */

  fillIdentity();
  fillContact();
  renderStats();
  renderValue();
  renderServices();
  renderApproach();
  renderSectors();
  renderTeam();
  renderMatters();
  renderInsights();
  renderFaq();
  initNav();
  initForm();
  initReveal();
})();
