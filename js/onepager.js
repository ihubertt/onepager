/* One-page portfolio: project filter and the one laser sweep over the build plate. */
(function () {
  "use strict";
  var de = document.documentElement.lang === "de";
  var plate = document.querySelector(".plate");
  var parts = Array.prototype.slice.call(document.querySelectorAll(".part"));
  var status = document.getElementById("plate-status");

  /* Filter: dims the parts that do not match, so the plate layout never jumps. */
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filters button"));
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      buttons.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var shown = 0;
      parts.forEach(function (p) {
        var hit = f === "all" || (" " + p.getAttribute("data-cat") + " ").indexOf(" " + f + " ") > -1;
        p.classList.toggle("dim", !hit);
        if (hit) { shown++; p.removeAttribute("tabindex"); p.removeAttribute("aria-hidden"); }
        else { p.setAttribute("tabindex", "-1"); p.setAttribute("aria-hidden", "true"); }
      });
      if (status) status.textContent = de ? shown + " von 8 Projekten hervorgehoben" : shown + " of 8 projects highlighted";
    });
  });

  /* Laser sweep: runs once when the plate first comes into view. */
  var motion = document.documentElement.classList.contains("motion");
  if (!plate || !motion || !("IntersectionObserver" in window)) return;
  var laser = plate.querySelector(".laser");
  plate.classList.add("armed");
  function measure() {
    var w = plate.clientWidth, sweep = 1.5;
    plate.style.setProperty("--w", w + "px");
    parts.forEach(function (p) {
      var x = p.offsetLeft / w;
      p.style.setProperty("--d", (x * sweep * 0.86).toFixed(3) + "s");
    });
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.disconnect();
      measure();
      plate.classList.add("run");
      plate.classList.remove("armed");
      setTimeout(function () {
        parts.forEach(function (p) { p.style.animation = "none"; p.style.clipPath = "none"; });
        if (laser) laser.style.display = "none";
      }, 2600);
    });
  }, { threshold: 0.18 });
  io.observe(plate);
})();
