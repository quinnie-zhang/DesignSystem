/*
 * Showcase helpers (plain JavaScript, no framework).
 * Loaded with `defer` BEFORE the SGDS script so it can snapshot each demo's
 * authored HTML before the web components upgrade and add attributes.
 */
(function () {
  "use strict";

  // ---------- 1. Code viewer: snapshot demo markup ----------
  function dedent(html) {
    const lines = html.replace(/^\n+|\s+$/g, "").split("\n");
    const indents = lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length);
    const min = indents.length ? Math.min.apply(null, indents) : 0;
    return lines.map(l => l.slice(min)).join("\n");
  }

  document.querySelectorAll(".demo").forEach(demo => {
    const source = dedent(demo.innerHTML);
    const details = document.createElement("details");
    details.className = "code";
    const summary = document.createElement("summary");
    summary.textContent = "View code";
    const copy = document.createElement("sgds-button");
    copy.className = "copy-btn";
    copy.setAttribute("size", "xs");
    copy.setAttribute("variant", "ghost");
    copy.textContent = "Copy";
    copy.addEventListener("click", () => {
      navigator.clipboard.writeText(source).then(() => {
        copy.textContent = "Copied!";
        setTimeout(() => (copy.textContent = "Copy"), 1500);
      });
    });
    const pre = document.createElement("pre");
    const code = document.createElement("code");
    code.textContent = source;
    pre.appendChild(code);
    details.append(summary, copy, pre);
    demo.after(details);
  });

  // ---------- 2. Left index + filter ----------
  const sections = Array.from(document.querySelectorAll("section.component"));
  const list = document.getElementById("index-list");
  const count = document.getElementById("count");
  const links = new Map();

  sections.forEach(sec => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + sec.id;
    a.textContent = sec.dataset.name;
    li.appendChild(a);
    list.appendChild(li);
    links.set(sec.id, a);
  });
  count.textContent = sections.length + " components";

  function applyFilter(term) {
    term = (term || "").trim().toLowerCase();
    let shown = 0;
    sections.forEach(sec => {
      const match = !term || sec.dataset.name.toLowerCase().includes(term) || sec.id.includes(term);
      sec.hidden = !match;
      links.get(sec.id).parentElement.hidden = !match;
      if (match) shown++;
    });
    count.textContent = term ? shown + " of " + sections.length + " components" : sections.length + " components";
  }
  const filter = document.getElementById("filter");
  ["sgds-input", "sgds-clear", "input"].forEach(evt =>
    filter.addEventListener(evt, e => applyFilter(e.target.value))
  );

  // Highlight the section in view
  const spy = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(a => a.classList.remove("active"));
          const a = links.get(entry.target.id);
          if (a) {
            a.classList.add("active");
            a.scrollIntoView({ block: "nearest" });
          }
        }
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );
  sections.forEach(s => spy.observe(s));

  // ---------- 3. Day / night theme ----------
  const root = document.documentElement;
  const themeSwitch = document.getElementById("theme-switch");
  const saved = localStorage.getItem("sgds-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (saved === "night" || (!saved && prefersDark)) {
    root.classList.add("sgds-night-theme");
    themeSwitch.setAttribute("checked", "");
  }
  themeSwitch.addEventListener("sgds-change", () => {
    const night = root.classList.toggle("sgds-night-theme");
    localStorage.setItem("sgds-theme", night ? "night" : "day");
  });

  // ---------- 4. Interactive demos: modal, drawer, toast ----------
  document.addEventListener("click", e => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      document.querySelector(opener.dataset.open).show();
      return;
    }
    const closer = e.target.closest("[data-close]");
    if (closer) {
      const host = closer.closest("sgds-modal, sgds-drawer");
      if (host) host.hide();
      return;
    }
    const toastBtn = e.target.closest("[data-toast]");
    if (toastBtn) {
      const ok = toastBtn.dataset.toast === "success";
      const toast = document.createElement("sgds-toast");
      toast.setAttribute("variant", ok ? "success" : "danger");
      toast.setAttribute("title", ok ? "Success" : "Error");
      toast.setAttribute("autohide", "");
      toast.setAttribute("dismissible", "");
      toast.innerHTML =
        '<sgds-icon slot="icon" name="' + (ok ? "check-circle-fill" : "exclamation-circle-fill") + '" size="md"></sgds-icon>' +
        (ok ? "Application submitted." : "Submission failed. Please try again.");
      document.getElementById("toast-container").appendChild(toast);
      requestAnimationFrame(() => toast.showToast());
      toast.addEventListener("sgds-after-hide", () => toast.remove());
    }
  });
})();
