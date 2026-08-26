// ============================================================
// Foundry IR — interactivity
// Plain script (no ES modules) so the site runs from file://.
// Reads window.HR from data/practice.js, which must load first.
// ============================================================

(function () {
  "use strict";

  var HR = window.HR || {};
  var STORE_KEY = "foundryhr:enquiries";   // namespaced: this origin hosts other pages too

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var NUM0 = new Intl.NumberFormat("en-SG", { maximumFractionDigits: 0 });
  var NUM1 = new Intl.NumberFormat("en-SG", { maximumFractionDigits: 1 });

  // The claim calculator works on Malaysian Industrial Court principles, so RM.
  function myr(n) {
    var v = Math.round(n);
    return (v < 0 ? "-" : "") + "RM " + NUM0.format(Math.abs(v));
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Minimal line-art icon set for the sector list.
  var ICONS = {
    gear:  '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/>',
    box:   '<path d="M3 8l9-4.5L21 8v8l-9 4.5L3 16z"/><path d="M3 8l9 4.5L21 8M12 12.5V20.5"/>',
    anchor:'<circle cx="12" cy="4.5" r="2"/><path d="M12 6.5v14M7 11h10M4 15.5a8 8 0 0 0 16 0"/>',
    crane: '<path d="M4 21h9M6.5 21V6h11M17.5 6l-4 4M17.5 6v3.5M13.5 10v4M11.5 14h4"/>',
    flask: '<path d="M9.5 3h5M10.5 3v6L5 19.5A1.5 1.5 0 0 0 6.3 21h11.4a1.5 1.5 0 0 0 1.3-1.5L13.5 9V3"/><path d="M7.8 15h8.4"/>',
    leaf:  '<path d="M20 4c0 9-5.5 14-12 14H4c0-9 5.5-14 12-14z"/><path d="M4 20c3-5 7-8 11-9.5"/>',
    bank:  '<path d="M3 9.5 12 4l9 5.5"/><path d="M5.5 12v6M10 12v6M14 12v6M18.5 12v6"/><path d="M3 21h18"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[name] || ICONS.gear) + "</svg>";
  }

  // ==========================================================
  // Hero proof strip (with count-up on first view)
  // ==========================================================
  function renderProof() {
    var strip = $("#proofStrip");
    if (!strip || !HR.proof) return;

    strip.innerHTML = HR.proof.map(function (p) {
      return '<li>' +
        '<p class="proof-value" data-target="' + p.value + '" data-format="' + (p.format || "plain") + '">' +
          '<span class="pv-num">0</span><span class="pv-suffix">' + esc(p.suffix || "") + '</span>' +
        '</p>' +
        '<p class="proof-label">' + esc(p.label) + '</p>' +
      '</li>';
    }).join("");

    countUpWhenVisible(strip);
  }

  function formatProof(n, format) {
    if (format === "compact") {
      return n >= 1000 ? NUM1.format(n / 1000) + "k" : NUM0.format(n);
    }
    return NUM0.format(n);
  }

  function countUpWhenVisible(strip) {
    var values = $$(".proof-value", strip);
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function settle() {
      values.forEach(function (el) {
        var target = Number(el.getAttribute("data-target")) || 0;
        $(".pv-num", el).textContent = formatProof(target, el.getAttribute("data-format"));
      });
    }

    if (reduced || !("IntersectionObserver" in window)) { settle(); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.disconnect();
        values.forEach(function (el) {
          var target = Number(el.getAttribute("data-target")) || 0;
          var format = el.getAttribute("data-format");
          var num = $(".pv-num", el);
          var start = performance.now();
          var dur = 1100;
          (function step(now) {
            var t = Math.min(1, (now - start) / dur);
            var eased = 1 - Math.pow(1 - t, 3);
            num.textContent = formatProof(Math.round(target * eased), format);
            if (t < 1) requestAnimationFrame(step);
          })(start);
        });
      });
    }, { threshold: 0.2 });

    io.observe(strip);
  }

  // ==========================================================
  // Sectors, credentials, services, phases
  // ==========================================================
  function renderSectors() {
    var list = $("#sectorList");
    if (!list || !HR.sectors) return;
    list.innerHTML = HR.sectors.map(function (s) {
      return '<li>' +
        '<span class="sector-ico" aria-hidden="true">' + icon(s.icon) + '</span>' +
        '<span class="sector-text">' +
          '<span class="sector-name">' + esc(s.name) + '</span>' +
          '<span class="sector-note">' + esc(s.note) + '</span>' +
        '</span>' +
      '</li>';
    }).join("");
  }

  function renderCredentials() {
    var dl = $("#credList");
    if (!dl || !HR.credentials) return;
    dl.innerHTML = HR.credentials.map(function (c) {
      return "<dt>" + esc(c.label) + "</dt><dd>" + esc(c.value) + "</dd>";
    }).join("");
  }

  function renderServices() {
    var grid = $("#serviceGrid");
    if (!grid || !HR.services) return;

    grid.innerHTML = HR.services.map(function (s, i) {
      var no = String(i + 1).padStart(2, "0");
      return '<article class="service-card reveal" id="svc-' + esc(s.id) + '">' +
        '<p class="svc-no">' + no + '</p>' +
        '<h3 class="svc-name">' + esc(s.name) + '</h3>' +
        '<p class="svc-kicker">' + esc(s.kicker) + '</p>' +
        '<p class="svc-summary">' + esc(s.summary) + '</p>' +
        '<ul class="svc-deliverables">' +
          s.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") +
        '</ul>' +
        '<div class="svc-outcomes">' +
          s.outcomes.map(function (o) {
            return '<div>' +
              '<p class="svc-outcome-metric">' + esc(o.metric) + '</p>' +
              '<p class="svc-outcome-label">' + esc(o.label) + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</article>';
    }).join("");

    var footer = $("#footerServices");
    if (footer) {
      footer.innerHTML = HR.services.slice(0, 6).map(function (s) {
        return '<li><a href="#svc-' + esc(s.id) + '">' + esc(s.name) + "</a></li>";
      }).join("");
    }
  }

  function renderPhases() {
    var track = $("#phaseTrack");
    if (!track || !HR.phases) return;
    track.innerHTML = HR.phases.map(function (p) {
      return '<li class="phase-card reveal">' +
        '<p class="phase-no">PHASE ' + esc(p.no) + '</p>' +
        '<h3 class="phase-name">' + esc(p.name) + '</h3>' +
        '<p class="phase-dur">' + esc(p.duration) + '</p>' +
        '<p class="phase-body">' + esc(p.body) + '</p>' +
        '<p class="phase-out">' + esc(p.output) + '</p>' +
      '</li>';
    }).join("");
  }

  // ==========================================================
  // Case studies + modal
  // ==========================================================
  function renderCases() {
    var grid = $("#caseGrid");
    if (!grid || !HR.cases) return;

    grid.innerHTML = HR.cases.map(function (c) {
      return '<button type="button" class="case-card reveal" data-case="' + esc(c.id) + '">' +
        '<p class="case-sector">' + esc(c.sector) + '</p>' +
        '<h3 class="case-headline">' + esc(c.headline) + '</h3>' +
        '<p class="case-scale">' + esc(c.scale) + '</p>' +
        '<div class="case-results">' +
          c.results.slice(0, 2).map(function (r) {
            return '<div>' +
              '<p class="case-result-value">' + esc(r.value) + '</p>' +
              '<p class="case-result-label">' + esc(r.label) + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
        '<p class="case-more">Read the engagement <span aria-hidden="true">&rarr;</span></p>' +
      '</button>';
    }).join("");

    grid.addEventListener("click", function (e) {
      var card = e.target.closest("[data-case]");
      if (card) openCase(card.getAttribute("data-case"), card);
    });
  }

  function renderQuotes() {
    var row = $("#quoteRow");
    if (!row || !HR.testimonials) return;
    row.innerHTML = HR.testimonials.map(function (t) {
      return '<figure class="quote-card reveal">' +
        "<blockquote>" + esc(t.text) + "</blockquote>" +
        '<figcaption class="quote-attr"><strong>' + esc(t.name) + "</strong>" + esc(t.org) + "</figcaption>" +
      "</figure>";
    }).join("");
  }

  var modal = $("#caseModal");
  var modalBody = $("#caseModalBody");
  var lastFocused = null;

  function showModal(html, trigger) {
    if (!modal) return;
    lastFocused = trigger || document.activeElement;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalBody.scrollTop = 0;
    modal.querySelector(".modal-panel").scrollTop = 0;
    var closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function openCase(id, trigger) {
    var c = (HR.cases || []).filter(function (x) { return x.id === id; })[0];
    if (!c) return;

    showModal(
      '<p class="modal-sector">' + esc(c.sector) + "</p>" +
      '<h2 class="modal-title" id="caseModalTitle">' + esc(c.headline) + "</h2>" +
      '<p class="modal-scale">' + esc(c.scale) + "</p>" +

      '<p class="modal-h">The situation</p>' +
      "<p>" + esc(c.challenge) + "</p>" +

      '<p class="modal-h">What we did</p>' +
      '<ul class="modal-list">' +
        c.intervention.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
      "</ul>" +

      '<p class="modal-h">Measured outcome</p>' +
      '<div class="modal-results">' +
        c.results.map(function (r) {
          return '<div class="modal-result">' +
            "<b>" + esc(r.value) + "</b>" +
            "<span>" + esc(r.label) + "</span>" +
            "<em>" + esc(r.note) + "</em>" +
          "</div>";
        }).join("") +
      "</div>" +

      '<div class="modal-quote">' +
        "<blockquote>" + esc(c.quote.text) + "</blockquote>" +
        "<cite>" + esc(c.quote.role) + "</cite>" +
      "</div>", trigger);
  }

  function closeCase() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close-modal")) closeCase();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeCase();
      if (e.key === "Tab" && !modal.hidden) trapFocus(e);
    });
  }

  function trapFocus(e) {
    var focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  // ==========================================================
  // Banking & financial services
  // ==========================================================
  function renderBanking() {
    var bank = HR.banking;
    if (!bank) return;

    var intro = $("#bankIntro");
    if (intro) intro.textContent = bank.intro;

    var ctx = $("#bankContext");
    if (ctx) {
      ctx.innerHTML = bank.context.map(function (c) {
        return '<div class="context-item reveal">' +
          "<dt>" + esc(c.label) + "</dt>" +
          "<dd>" + esc(c.value) + "</dd>" +
        "</div>";
      }).join("");
    }

    var grid = $("#bankUseCases");
    if (grid) {
      grid.innerHTML = bank.useCases.map(function (u) {
        return '<article class="usecase-card reveal" id="uc-' + esc(u.id) + '">' +
          '<p class="uc-tag">' + esc(u.tag) + "</p>" +
          '<h4 class="uc-title">' + esc(u.title) + "</h4>" +
          '<p class="uc-label">The situation</p>' +
          '<p class="uc-text">' + esc(u.situation) + "</p>" +
          '<p class="uc-label">What is actually at stake</p>' +
          '<p class="uc-text uc-stake">' + esc(u.stake) + "</p>" +
          '<p class="uc-label">What we do</p>' +
          '<ul class="uc-list">' +
            u.whatWeDo.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") +
          "</ul>" +
        "</article>";
      }).join("");
    }
  }

  // ==========================================================
  // Insights — filterable notes, opened in the modal reader
  // ==========================================================
  function renderInsights() {
    var ins = HR.insights;
    var grid = $("#postGrid");
    if (!ins || !grid) return;

    var intro = $("#insightsIntro");
    if (intro) intro.textContent = ins.intro;

    var posts = ins.posts;
    var categories = ["All"].concat(posts.map(function (p) { return p.category; })
      .filter(function (c, i, arr) { return arr.indexOf(c) === i; }));

    var filters = $("#postFilters");
    if (filters) {
      filters.innerHTML = categories.map(function (c, i) {
        return '<button type="button" class="filter-chip' + (i === 0 ? " is-on" : "") + '"' +
          ' data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
      }).join("");

      filters.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-filter]");
        if (!chip) return;
        $$(".filter-chip", filters).forEach(function (b) {
          var on = b === chip;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-pressed", String(on));
        });
        applyFilter(chip.getAttribute("data-filter"));
      });
    }

    grid.innerHTML = posts.map(function (p) {
      return '<article class="post-card reveal" data-category="' + esc(p.category) + '">' +
        '<div class="post-meta">' +
          '<span class="post-cat">' + esc(p.category) + "</span>" +
          '<span class="post-date">' + esc(p.date) + "</span>" +
        "</div>" +
        '<h3 class="post-title">' + esc(p.title) + "</h3>" +
        '<p class="post-excerpt">' + esc(p.excerpt) + "</p>" +
        '<div class="post-foot">' +
          '<button type="button" class="post-read" data-post="' + esc(p.id) + '">Read the note <span aria-hidden="true">&rarr;</span></button>' +
          '<span class="post-time">' + esc(p.readTime) + "</span>" +
        "</div>" +
      "</article>";
    }).join("");

    function applyFilter(cat) {
      var shown = 0;
      $$(".post-card", grid).forEach(function (card) {
        var match = cat === "All" || card.getAttribute("data-category") === cat;
        card.hidden = !match;
        if (match) shown++;
      });
      var empty = $("#postEmpty");
      if (empty) empty.hidden = shown > 0;
    }

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-post]");
      if (btn) openPost(btn.getAttribute("data-post"), btn);
    });
  }

  function openPost(id, trigger) {
    var post = ((HR.insights || {}).posts || []).filter(function (p) { return p.id === id; })[0];
    if (!post) return;

    var bodyHtml = post.body.map(function (block) {
      if (block.h) return '<h3 class="article-h">' + esc(block.h) + "</h3>";
      if (block.list) {
        return '<ul class="article-list">' +
          block.list.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") +
        "</ul>";
      }
      return "<p>" + esc(block.p) + "</p>";
    }).join("");

    showModal(
      '<p class="modal-sector">' + esc(post.category) + " · " + esc(post.date) + " · " + esc(post.readTime) + " read</p>" +
      '<h2 class="modal-title article-title" id="caseModalTitle">' + esc(post.title) + "</h2>" +
      '<div class="article-body">' + bodyHtml + "</div>" +
      '<div class="article-takeaway">' +
        '<p class="uc-label">Takeaway</p>' +
        "<p>" + esc(post.takeaway) + "</p>" +
      "</div>" +
      '<p class="article-note">Practice commentary, written for people who run these situations. It is general in nature and is not legal advice on any particular matter.</p>' +
      '<div class="diag-cta"><a class="btn btn-primary" href="#contact" data-close-modal>Talk to us about this</a></div>',
      trigger
    );
  }

  // ==========================================================
  // Malaysia resources & capacity
  // ==========================================================
  function renderMalaysia() {
    var my = HR.malaysia;
    if (!my) return;

    var intro = $("#myIntro");
    if (intro) intro.textContent = my.intro;

    var cap = $("#myCapacity");
    if (cap) {
      cap.innerHTML = my.capacity.map(function (c) {
        return '<li class="capacity-item reveal">' +
          '<p class="capacity-value">' + esc(c.value) + '</p>' +
          '<p class="capacity-label">' + esc(c.label) + '</p>' +
          '<p class="capacity-note">' + esc(c.note) + '</p>' +
        '</li>';
      }).join("");
    }

    var corr = $("#myCorridors");
    if (corr) {
      corr.innerHTML = my.corridors.map(function (c) {
        return '<li>' +
          '<span class="corridor-name">' + esc(c.name) + '</span>' +
          '<span class="corridor-note">' + esc(c.note) + '</span>' +
        '</li>';
      }).join("");
    }

    var com = $("#myCommitments");
    if (com) {
      com.innerHTML = my.commitments.map(function (c) {
        return "<dt>" + esc(c.label) + "</dt><dd>" + esc(c.value) + "</dd>";
      }).join("");
    }

    var fw = $("#myFrameworks");
    if (fw) {
      fw.innerHTML = my.frameworks.map(function (f) {
        return "<li>" + esc(f) + "</li>";
      }).join("");
    }
  }

  // ==========================================================
  // Engagement diagnostic
  // ==========================================================
  function renderDiagnostic() {
    var wrap = $("#diagQuestions");
    var diag = HR.diagnostic;
    if (!wrap || !diag) return;

    var intro = $("#diagIntro");
    if (intro) intro.textContent = diag.intro;

    wrap.innerHTML = diag.questions.map(function (q, qi) {
      return '<fieldset class="diag-q">' +
        '<legend class="diag-q-head">' +
          '<span class="diag-q-no">Q' + String(qi + 1).padStart(2, "0") + "</span> " +
          '<span class="diag-q-text">' + esc(q.q) + "</span>" +
        "</legend>" +
        '<div class="diag-opts">' +
          q.options.map(function (o, oi) {
            var id = "q" + qi + "o" + oi;
            return '<label class="diag-opt" for="' + id + '">' +
              '<input type="radio" id="' + id + '" name="q' + qi + '" value="' + o.s + '" />' +
              "<span>" + esc(o.t) + "</span>" +
            "</label>";
          }).join("") +
        "</div>" +
      "</fieldset>";
    }).join("");

    var form = $("#diagForm");
    var progress = $("#diagProgress");
    var result = $("#diagResult");
    var total = diag.questions.length;

    function answered() {
      return $$('input[type="radio"]:checked', form).length;
    }

    function updateProgress() {
      if (progress) {
        progress.textContent = answered() + " of " + total + " answered";
        progress.classList.remove("is-error");
      }
    }

    form.addEventListener("change", function (e) {
      var input = e.target;
      if (input.type !== "radio") return;
      // Explicit selected state (works even where :has() is unsupported).
      $$('input[name="' + input.name + '"]', form).forEach(function (sib) {
        sib.closest(".diag-opt").classList.toggle("is-picked", sib.checked);
      });
      updateProgress();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (answered() < total) {
        if (progress) {
          progress.textContent = "Answer all " + total + " questions to score (" + answered() + " done)";
          progress.classList.add("is-error");
        }
        var firstBlank = diag.questions.map(function (_, i) { return i; })
          .filter(function (i) { return !$('input[name="q' + i + '"]:checked', form); })[0];
        var target = $('input[name="q' + firstBlank + '"]', form);
        if (target) target.closest(".diag-q").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      showDiagResult(scoreDiagnostic(form), result);
    });

    var reset = $("#diagReset");
    if (reset) {
      reset.addEventListener("click", function () {
        form.reset();
        $$(".diag-opt", form).forEach(function (o) { o.classList.remove("is-picked"); });
        if (result) { result.hidden = true; result.innerHTML = ""; }
        updateProgress();
      });
    }

    updateProgress();
  }

  function scoreDiagnostic(form) {
    return $$('input[type="radio"]:checked', form).reduce(function (sum, i) {
      return sum + Number(i.value);
    }, 0);
  }

  function showDiagResult(score, result) {
    var diag = HR.diagnostic;
    var max = diag.questions.length * 3;
    var band = diag.bands.filter(function (b) { return score >= b.min && score <= b.max; })[0] || diag.bands[0];

    var recs = band.recommend.map(function (id) {
      return (HR.services || []).filter(function (s) { return s.id === id; })[0];
    }).filter(Boolean);

    result.innerHTML =
      '<div class="diag-score-row">' +
        '<p class="diag-band">' + esc(band.name) + "</p>" +
        '<p class="diag-score">Score ' + score + " / " + max + "</p>" +
      "</div>" +
      '<div class="diag-meter"><div class="diag-meter-fill"></div></div>' +
      '<p class="diag-verdict">' + esc(band.verdict) + "</p>" +
      '<p class="diag-rec-title">Where we would start</p>' +
      '<div class="diag-recs">' +
        recs.map(function (s) {
          return '<a class="diag-rec" href="#svc-' + esc(s.id) + '">' +
            "<strong>" + esc(s.name) + "</strong>" +
            "<span>" + esc(s.kicker) + "</span>" +
          "</a>";
        }).join("") +
      "</div>" +
      '<div class="diag-cta">' +
        '<a class="btn btn-primary" href="#contact">Discuss this on a floor walk</a>' +
        '<p class="diag-disclaimer">Indicative only. A floor walk tests these answers against what is actually happening on shift.</p>' +
      "</div>";

    result.hidden = false;
    requestAnimationFrame(function () {
      var fill = $(".diag-meter-fill", result);
      if (fill) fill.style.width = Math.round((score / max) * 100) + "%";
    });
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // ==========================================================
  // Dismissal claim exposure calculator
  // Malaysian Industrial Court principles: backwages (capped at 24
  // months for a confirmed employee) plus compensation in lieu of
  // reinstatement at one month per year of service, less any
  // contributory-conduct deduction. Indicative planning range only.
  // ==========================================================
  var BACKWAGES_CAP_MONTHS = 24;

  function initCalculator() {
    var form = $("#calcForm");
    var out = $("#calcOut");
    if (!form || !out) return;

    var inputs = {
      salary:    $("#calcSalary"),
      years:     $("#calcYears"),
      months:    $("#calcMonths"),
      deduction: $("#calcDeduction"),
      claims:    $("#calcClaims")
    };

    function num(el) {
      var v = parseFloat(el.value);
      return isFinite(v) ? v : NaN;
    }

    function compute() {
      var salary    = num(inputs.salary);
      var years     = num(inputs.years);
      var months    = num(inputs.months);
      var deduction = num(inputs.deduction);
      var claims    = num(inputs.claims);

      var invalid = [salary, years, months, deduction, claims].some(function (v) { return isNaN(v) || v < 0; });
      if (invalid) {
        out.innerHTML = '<p class="calc-headline">Indicative award exposure</p>' +
          '<p class="calc-error">Enter a positive number in every field to see the band.</p>';
        return;
      }

      claims = Math.max(1, Math.round(claims));
      var cappedMonths = Math.min(months, BACKWAGES_CAP_MONTHS);
      var cut = Math.min(deduction, 100) / 100;

      var backwages  = salary * cappedMonths * (1 - cut);
      var inLieu     = salary * Math.floor(years);          // one month per completed year
      var perClaim   = backwages + inLieu;
      var total      = perClaim * claims;
      var barMax     = Math.max(backwages, inLieu, 1);

      var capNote = months > BACKWAGES_CAP_MONTHS
        ? NUM0.format(months) + " months to award, capped at " + BACKWAGES_CAP_MONTHS + " for backwages"
        : NUM0.format(cappedMonths) + " months of backwages, under the " + BACKWAGES_CAP_MONTHS + "-month cap";

      out.innerHTML =
        '<p class="calc-headline">Indicative award exposure' + (claims > 1 ? " · " + claims + " matters" : "") + '</p>' +
        '<p class="calc-big">' + myr(total) + "</p>" +
        '<p class="calc-big-label">' +
          (claims > 1 ? myr(perClaim) + " per matter. " : "") +
          esc(capNote) + (cut > 0 ? ", less a " + NUM0.format(deduction) + "% contributory deduction" : "") + ".</p>" +

        '<div class="calc-bars">' +
          '<div>' +
            '<p class="calc-bar-label"><span>Backwages</span><b>' + myr(backwages) + "</b></p>" +
            '<div class="calc-bar-track"><div class="calc-bar-fill now" data-w="' + ((backwages / barMax) * 100) + '"></div></div>' +
          "</div>" +
          '<div>' +
            '<p class="calc-bar-label"><span>Compensation in lieu of reinstatement</span><b>' + myr(inLieu) + "</b></p>" +
            '<div class="calc-bar-track"><div class="calc-bar-fill target" data-w="' + ((inLieu / barMax) * 100) + '"></div></div>' +
          "</div>" +
        "</div>" +

        '<div class="calc-savings">' +
          '<p class="calc-savings-value">' + myr(perClaim) + " per matter</p>" +
          '<p class="calc-savings-label">Before legal costs, management time and the effect on the next bargaining cycle. ' +
            "A rebuilt inquiry process usually costs a fraction of one award — which is the whole argument for doing it before the claim, not after.</p>" +
        "</div>" +

        '<div class="calc-meta">' +
          "<div><span>Backwages months applied</span><b>" + NUM0.format(cappedMonths) + "</b></div>" +
          "<div><span>Completed years counted</span><b>" + NUM0.format(Math.floor(years)) + "</b></div>" +
          "<div><span>Monthly salary</span><b>" + myr(salary) + "</b></div>" +
          "<div><span>Matters in play</span><b>" + NUM0.format(claims) + "</b></div>" +
        "</div>";

      requestAnimationFrame(function () {
        $$(".calc-bar-fill", out).forEach(function (bar) {
          bar.style.width = Math.max(0, Math.min(100, Number(bar.getAttribute("data-w")))) + "%";
        });
      });
    }

    Object.keys(inputs).forEach(function (k) {
      inputs[k].addEventListener("input", compute);
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    compute();
  }

  // ==========================================================
  // Enquiry form
  // ==========================================================
  function initEnquiry() {
    var form = $("#enquiryForm");
    if (!form) return;

    var sectorSel = $("#fSector");
    if (sectorSel && HR.sectors) {
      sectorSel.innerHTML = HR.sectors.map(function (s) {
        return "<option>" + esc(s.name) + "</option>";
      }).join("") + "<option>Other industrial operation</option>";
    }

    var interestSel = $("#fInterest");
    if (interestSel && HR.services) {
      interestSel.innerHTML =
        '<option value="">Not sure yet — start with an IR review</option>' +
        HR.services.map(function (s) { return "<option>" + esc(s.name) + "</option>"; }).join("");
    }

    var status = $("#formStatus");

    function setError(id, message) {
      var input = $("#" + id);
      var slot = $('[data-error-for="' + id + '"]');
      if (slot) slot.textContent = message || "";
      if (input) {
        if (message) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
      return !message;
    }

    function validate() {
      var ok = true;
      ok = setError("fName", $("#fName").value.trim() ? "" : "Tell us who to ask for.") && ok;
      ok = setError("fCompany", $("#fCompany").value.trim() ? "" : "Which company or site?") && ok;

      var email = $("#fEmail").value.trim();
      var emailMsg = !email ? "We need a work email to reply to."
        : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "That email address doesn't look right.");
      ok = setError("fEmail", emailMsg) && ok;

      return ok;
    }

    ["fName", "fCompany", "fEmail"].forEach(function (id) {
      var el = $("#" + id);
      if (el) el.addEventListener("blur", validate);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";

      if (!validate()) {
        status.textContent = "Please fix the highlighted fields.";
        status.classList.add("err");
        var firstBad = $('[aria-invalid="true"]', form);
        if (firstBad) firstBad.focus();
        return;
      }

      var entry = {
        name: $("#fName").value.trim(),
        company: $("#fCompany").value.trim(),
        role: $("#fRole").value.trim(),
        email: $("#fEmail").value.trim(),
        phone: $("#fPhone").value.trim(),
        country: $("#fCountry").value,
        sector: $("#fSector").value,
        union: $("#fUnion").value,
        headcount: $("#fHeadcount").value,
        interest: $("#fInterest").value,
        message: $("#fMessage").value.trim(),
        submittedAt: new Date().toISOString()
      };

      var saved = save(entry);

      status.textContent = saved
        ? "Thank you, " + entry.name.split(" ")[0] + ". Your request is recorded — we reply within one working day. " +
          "(No mail backend is configured yet, so this is stored in your browser only.)"
        : "Your details couldn't be stored locally, but nothing else is broken — email us directly and we'll pick it up.";
      status.classList.add(saved ? "ok" : "err");

      if (saved) form.reset();
    });

    function save(entry) {
      try {
        var all = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
        if (!Array.isArray(all)) all = [];
        all.push(entry);
        localStorage.setItem(STORE_KEY, JSON.stringify(all));
        return true;
      } catch (err) {
        return false;   // private mode, quota, or file:// restrictions
      }
    }
  }

  // ==========================================================
  // Chrome: nav toggle, active section, scroll progress, reveal
  // ==========================================================
  function initChrome() {
    var year = $("#year");
    if (year) year.textContent = new Date().getFullYear();

    var toggle = $("#navToggle");
    var nav = $("#mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    var progress = $("#headerProgress");
    var navLinks = $$("#mainNav a[href^='#']");
    var sections = navLinks
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    function onScroll() {
      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      }
      var pos = window.scrollY + 140;
      var currentId = null;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= pos) currentId = sec.id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + currentId);
      });
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  // ==========================================================
  // Boot
  // ==========================================================
  renderProof();
  renderSectors();
  renderCredentials();
  renderServices();
  renderPhases();
  renderCases();
  renderQuotes();
  renderBanking();
  renderInsights();
  renderMalaysia();
  renderDiagnostic();
  initCalculator();
  initEnquiry();
  initChrome();
})();
