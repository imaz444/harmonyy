(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "harmonyy-theme";
  var THEMES = ["light", "dark", "punk"];
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try { var t = localStorage.getItem(KEY); return THEMES.indexOf(t) >= 0 ? t : null; } catch (e) { return null; }
  }
  function current() { return saved() || (system.matches ? "dark" : "light"); }
  function show(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-theme") === theme));
    });
  }
  root.classList.add("js");
  show(current());

  function add(parent, tag, text, cls) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return parent.appendChild(el);
  }
  function longDate(iso) {
    var p = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || "");
    var months = "January February March April May June July August September October November December".split(" ");
    return p && months[p[2] - 1] ? Number(p[3]) + " " + months[p[2] - 1] + " " + p[1] : null;
  }
  // Same content as the block update-release.ps1 writes into index.html.
  function release(data) {
    var box = document.getElementById("release");
    var list = document.getElementById("notes");
    if (!box || !data || data.schema !== 1 || !/^\d+(\.\d+)+$/.test(data.versionName)) return;
    var apk = data.apk || {};
    var ready = /^https:\/\/github\.com\/imaz444\/harmonyy\/releases\/download\/[\w.\-\/]+\.apk$/.test(apk.url || "") &&
      apk.size > 0 && /^[0-9a-f]{64}$/i.test(apk.sha256 || "");
    box.textContent = "";
    if (ready) add(box, "a", "Download APK", "btn").href = apk.url;
    else add(box, "p", "Download coming soon", "btn off");
    var facts = add(box, "dl", "", "facts");
    function fact(name, value, cls) { add(facts, "dt", name); add(facts, "dd", value, cls); }
    fact("Version", data.versionName);
    fact("Needs", "Android 8.0 or later");
    if (ready) {
      fact("Size", Math.max(1, Math.round(apk.size / 1e6)) + " MB");
      if (longDate(data.released)) fact("Released", longDate(data.released));
      fact("SHA-256", apk.sha256.toLowerCase(), "sum");
    } else {
      fact("Status", "Not released yet");
    }
    if (list && Array.isArray(data.notes) && data.notes.length) {
      document.getElementById("notes-title").textContent = "New in " + data.versionName;
      list.textContent = "";
      data.notes.forEach(function (n) { add(list, "li", String(n)); });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    show(current());
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-set-theme");
        try { localStorage.setItem(KEY, t); } catch (e) { /* the choice lasts for this visit */ }
        show(t);
      });
    });
    if (system.addEventListener) system.addEventListener("change", function () { if (!saved()) show(current()); });
    fetch("latest.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(release)
      .catch(function () { /* the details already in the page stay */ });
  });
})();
