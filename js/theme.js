/* Light / dark theme, loaded in <head> so the page is drawn in the right colours from the start.
   "Auto" follows the device's setting; the choice is kept in this browser. */
(function () {
  const KEY = "bench-tools.theme";
  const MODES = ["auto", "light", "dark"];
  const get = () => { try { const v = localStorage.getItem(KEY); return MODES.includes(v) ? v : "auto"; } catch { return "auto"; } };
  const apply = m => { if (m === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", m); };
  apply(get());
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("button"); b.type = "button"; b.id = "themeBtn"; b.className = "noprint";
    b.textContent = "Theme: " + get(); b.title = "Switch between automatic, light and dark";
    b.addEventListener("click", () => { const m = MODES[(MODES.indexOf(get()) + 1) % MODES.length]; try { localStorage.setItem(KEY, m); } catch {} apply(m); b.textContent = "Theme: " + m; });
    const ver = document.querySelector(".ver"); if (ver) ver.after(b);
  });
})();
