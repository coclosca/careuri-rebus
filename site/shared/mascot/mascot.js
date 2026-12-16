/* PlayLudiq · shared mascot
   A small dog that pops up after an answer: wags its tail and ears for a right answer,
   looks sad (ears and tail down, a tear) for a wrong one. Use: PL_MASCOT(true|false). */
(function () {
  "use strict";
  const DOG = '<svg viewBox="0 0 160 120" aria-hidden="true">' +
    '<g class="pl-dog-tail"><path d="M118 70 q22 -10 26 -34" stroke-width="10" stroke-linecap="round" fill="none" class="pl-dog-fur-st"/></g>' +
    '<ellipse cx="92" cy="80" rx="34" ry="22" class="pl-dog-fur"/>' +
    '<rect x="68" y="88" width="10" height="24" rx="5" class="pl-dog-fur"/><rect x="104" y="88" width="10" height="24" rx="5" class="pl-dog-fur"/>' +
    '<g class="pl-dog-head"><circle cx="56" cy="52" r="26" class="pl-dog-fur"/>' +
    '<g class="pl-dog-ear pl-dog-ear-l"><ellipse class="pl-dog-dark" cx="31" cy="50" rx="9" ry="19" transform="rotate(18 31 50)"/></g>' +
    '<g class="pl-dog-ear pl-dog-ear-r"><ellipse class="pl-dog-dark" cx="81" cy="50" rx="9" ry="19" transform="rotate(-18 81 50)"/></g>' +
    '<ellipse cx="56" cy="62" rx="13" ry="10" class="pl-dog-muzzle"/>' +
    '<circle cx="47" cy="47" r="4" class="pl-dog-ink"/><circle cx="65" cy="47" r="4" class="pl-dog-ink"/><ellipse cx="56" cy="58" rx="5" ry="4" class="pl-dog-ink"/>' +
    '<path class="pl-dog-smile pl-dog-line" d="M48 65 q8 8 16 0" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse class="pl-dog-smile pl-dog-tongue" cx="58" cy="71" rx="4" ry="5"/>' +
    '<path class="pl-dog-frown pl-dog-line" d="M48 70 q8 -7 16 0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path class="pl-dog-tear" d="M44 54 q-4 8 0 11 q4 -3 0 -11z"/></g></svg>';
  let el = null, timer = 0;
  window.PL_MASCOT = function (good) {
    try {
      if (!el || !el.isConnected) {
        el = document.createElement("div"); el.className = "pl-mascot"; el.setAttribute("aria-hidden", "true");
        el.innerHTML = DOG + '<span class="pl-mascot-txt"></span>'; document.body.appendChild(el);
      }
      clearTimeout(timer);
      el.classList.remove("happy", "sad", "show"); void el.offsetWidth;
      el.classList.add(good ? "happy" : "sad", "show");
      el.querySelector(".pl-mascot-txt").textContent = good ? "Bravo!" : "Mai încearcă!";
      timer = setTimeout(() => el.classList.remove("show"), 1700);
    } catch (e) { /* decoration only */ }
  };
})();
