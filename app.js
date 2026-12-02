// Built by @frenkiofficial — https://github.com/frenkiofficial
// Pure social-proof logic first (testable in Node), DOM wiring at the bottom.
// Every top-level name here is prefixed SP_ so it can never clash with data.js.

function SP_stars(rating) {
  let out = "";
  for (let i = 1; i <= 5; i++) out += i <= rating ? "★" : "☆";
  return out;
}

function SP_average(list) {
  if (!list.length) return 0;
  const sum = list.reduce(function (acc, t) { return acc + t.rating; }, 0);
  return Math.round((sum / list.length) * 100) / 100;
}

function SP_distribution(list) {
  const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  list.forEach(function (t) {
    if (dist[t.rating] != null) dist[t.rating]++;
  });
  return dist;
}

function SP_hasNumber(text) {
  return /\d/.test(text || "");
}

function SP_trustScore(t) {
  let score = 0;
  const passed = [];
  if ((t.name || "").trim().split(/\s+/).length >= 2) { score += 25; passed.push("Full name given"); }
  if (SP_hasNumber(t.result || "") || SP_hasNumber(t.quote || "")) { score += 25; passed.push("Specific result with a number"); }
  if ((t.business || "").trim().length > 0) { score += 25; passed.push("Business named"); }
  if (t.rating === 5) { score += 25; passed.push("5-star rating"); }
  else if (t.rating === 4) { score += 15; passed.push("4-star rating"); }
  const verdict = score >= 90 ? "Very convincing — specific, named, and five stars."
    : score >= 60 ? "Solid — add a number or a full name to make it stronger."
    : "Weak proof — anonymous praise with no detail convinces nobody.";
  return { score: Math.min(100, score), passed: passed, verdict: verdict };
}

function SP_formatTestimonial(t, formatId) {
  const stars = SP_stars(t.rating);
  if (formatId === "instagram") {
    const tags = SOCIAL_PROOF_DATA.hashtagSets.instagram.join(" ");
    return "⭐ " + t.rating + "/5 — " + t.business + "\n\n" +
      "“" + t.quote + "”\n\n" +
      "— " + t.name + ", " + t.role + "\n" +
      "📈 " + t.result + "\n\n" +
      tags;
  }
  if (formatId === "google") {
    return stars + "  " + t.rating + " out of 5\n" +
      t.name + " · " + t.date + "\n\n" +
      t.quote + "\n\n" +
      "Result: " + t.result;
  }
  // website card (default)
  return stars + "\n\n" +
    "“" + t.quote + "”\n\n" +
    "— " + t.name + ", " + t.role + " (" + t.business + ")\n" +
    "Result: " + t.result;
}

function SP_filterByRating(list, minRating) {
  return list.filter(function (t) { return t.rating >= minRating; });
}

function SP_validateNew(input) {
  const errors = [];
  if (!(input.name || "").trim()) errors.push("Customer name is required.");
  if (!(input.business || "").trim()) errors.push("Business is required.");
  if (!(input.quote || "").trim()) errors.push("The quote itself is required.");
  if (!(input.rating >= 1 && input.rating <= 5)) errors.push("Rating must be 1–5 stars.");
  return errors;
}

// ---- App state (single prefixed object, no stray globals) ----
const SP_state = {
  testimonials: [],
  format: "website",
  minRating: 1,
  selectedId: null
};

// ---- DOM wiring (skipped in Node, where document is undefined) ----
if (typeof document !== "undefined" && document.addEventListener) {
  document.addEventListener("DOMContentLoaded", function () {
    const SP_listEl = document.getElementById("spList");
    const SP_avgEl = document.getElementById("spAvg");
    const SP_countEl = document.getElementById("spCount");
    const SP_distEl = document.getElementById("spDist");
    const SP_previewEl = document.getElementById("spPreview");
    const SP_trustEl = document.getElementById("spTrust");
    const SP_trustBar = document.getElementById("spTrustBar");
    const SP_trustVerdict = document.getElementById("spTrustVerdict");
    const SP_checksEl = document.getElementById("spChecks");
    const SP_formatDesc = document.getElementById("spFormatDesc");
    const SP_copyNote = document.getElementById("spCopyNote");

    function SP_visible() {
      return SP_filterByRating(SP_state.testimonials, SP_state.minRating);
    }

    function SP_selected() {
      return SP_state.testimonials.find(function (t) { return t.id === SP_state.selectedId; }) ||
        SP_visible()[0] || null;
    }

    function SP_renderStats() {
      const list = SP_state.testimonials;
      SP_avgEl.textContent = SP_average(list).toFixed(2) + " / 5";
      SP_countEl.textContent = list.length + " testimonial" + (list.length === 1 ? "" : "s") + " collected";
      const dist = SP_distribution(list);
      SP_distEl.innerHTML = "";
      [5, 4, 3, 2, 1].forEach(function (star) {
        const row = document.createElement("div");
        row.className = "dist-row";
        const pct = list.length ? Math.round((dist[star] / list.length) * 100) : 0;
        row.innerHTML = "<span class='dist-label'>" + star + "★</span>" +
          "<span class='dist-track'><span class='dist-fill' style='width:" + pct + "%'></span></span>" +
          "<span class='dist-count'>" + dist[star] + " (" + pct + "%)</span>";
        SP_distEl.appendChild(row);
      });
    }

    function SP_renderList() {
      const visible = SP_visible();
      SP_listEl.innerHTML = "";
      if (!visible.length) {
        SP_listEl.innerHTML = '<p class="muted">No testimonials match this filter yet.</p>';
        return;
      }
      visible.forEach(function (t) {
        const card = document.createElement("article");
        card.className = "proof-card" + (SP_state.selectedId === t.id ? " selected" : "");
        card.innerHTML =
          "<div class='proof-stars'>" + SP_stars(t.rating) + "</div>" +
          "<p class='proof-quote'>“" + t.quote + "”</p>" +
          "<p class='proof-meta'><strong>" + t.name + "</strong> · " + t.role + "<br>" +
          t.business + " · " + t.date + "</p>" +
          "<p class='proof-result'>📈 " + t.result + "</p>";
        card.addEventListener("click", function () {
          SP_state.selectedId = t.id;
          SP_renderList();
          SP_renderPreview();
        });
        SP_listEl.appendChild(card);
      });
    }

    function SP_renderPreview() {
      const t = SP_selected();
      if (!t) {
        SP_previewEl.textContent = "Add a testimonial to see the formatted output.";
        SP_trustEl.textContent = "—";
        SP_trustBar.style.width = "0%";
        SP_trustVerdict.textContent = "";
        SP_checksEl.innerHTML = "";
        return;
      }
      SP_previewEl.textContent = SP_formatTestimonial(t, SP_state.format);
      const trust = SP_trustScore(t);
      SP_trustEl.textContent = trust.score + " / 100";
      SP_trustBar.style.width = trust.score + "%";
      SP_trustVerdict.textContent = trust.verdict + " (" + t.name + ", " + t.business + ")";
      SP_checksEl.innerHTML = "";
      trust.passed.forEach(function (label) {
        const li = document.createElement("li");
        li.textContent = "✓ " + label;
        SP_checksEl.appendChild(li);
      });
      const fmt = SOCIAL_PROOF_DATA.formats.find(function (f) { return f.id === SP_state.format; });
      SP_formatDesc.textContent = fmt ? fmt.description : "";
    }

    function SP_renderAll() {
      SP_renderStats();
      SP_renderList();
      SP_renderPreview();
    }

    // Format switcher
    const SP_formatEl = document.getElementById("spFormat");
    SOCIAL_PROOF_DATA.formats.forEach(function (f) {
      const opt = document.createElement("option");
      opt.value = f.id;
      opt.textContent = f.label;
      SP_formatEl.appendChild(opt);
    });
    SP_formatEl.value = SP_state.format;
    SP_formatEl.addEventListener("change", function () {
      SP_state.format = SP_formatEl.value;
      SP_renderPreview();
    });

    // Rating filter
    const SP_filterEl = document.getElementById("spFilter");
    [1, 2, 3, 4, 5].forEach(function (min) {
      const opt = document.createElement("option");
      opt.value = String(min);
      opt.textContent = min + "★ and up";
      SP_filterEl.appendChild(opt);
    });
    SP_filterEl.value = "1";
    SP_filterEl.addEventListener("change", function () {
      SP_state.minRating = parseInt(SP_filterEl.value, 10) || 1;
      SP_renderList();
      SP_renderPreview();
    });

    // Sample button: load one more realistic testimonial
    document.getElementById("spSampleBtn").addEventListener("click", function () {
      const s = SOCIAL_PROOF_DATA.sampleNew;
      if (SP_state.testimonials.some(function (t) { return t.id === "t7"; })) {
        SP_copyNote.textContent = "Sample testimonial already added.";
        return;
      }
      const copy = Object.assign({}, s, { id: "t7" });
      SP_state.testimonials.push(copy);
      SP_state.selectedId = "t7";
      SP_copyNote.textContent = "";
      SP_renderAll();
    });

    // Add-your-own form
    document.getElementById("spAddBtn").addEventListener("click", function () {
      const name = document.getElementById("spName").value.trim();
      const business = document.getElementById("spBusiness").value.trim();
      const role = document.getElementById("spRole").value.trim() || "Customer";
      const rating = parseInt(document.getElementById("spRating").value, 10) || 5;
      const result = document.getElementById("spResult").value.trim();
      const quote = document.getElementById("spQuote").value.trim();
      const errors = SP_validateNew({ name: name, business: business, quote: quote, rating: rating });
      const errEl = document.getElementById("spFormError");
      if (errors.length) {
        errEl.textContent = errors.join(" ");
        return;
      }
      errEl.textContent = "";
      const t = {
        id: "u" + Date.now(),
        name: name,
        business: business,
        role: role,
        rating: rating,
        result: result || "Result not specified yet",
        quote: quote,
        platform: "website",
        date: new Date().toISOString().slice(0, 10)
      };
      SP_state.testimonials.push(t);
      SP_state.selectedId = t.id;
      SP_copyNote.textContent = "Testimonial added — average rating updated.";
      SP_renderAll();
    });

    // Copy formatted output
    document.getElementById("spCopyBtn").addEventListener("click", function () {
      const text = SP_previewEl.textContent;
      function done() { SP_copyNote.textContent = "Formatted testimonial copied to clipboard."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          SP_copyNote.textContent = "Copy failed — select the text manually.";
        });
      } else {
        SP_copyNote.textContent = "Clipboard not available in this browser.";
      }
    });

    SP_state.testimonials = SOCIAL_PROOF_DATA.testimonials.slice();
    SP_state.selectedId = "t1";
    SP_renderAll();
  });
}
