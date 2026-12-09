document.addEventListener("DOMContentLoaded", function () {

  /* PROJECTS DATA */
  var projects = [
    ["graphic","independence-day.jpg","Independence Day Creative","Independence Day Creative"],
    ["graphic","mini-cooper.jpg","Mini Cooper Promotional Design","Mini Cooper"],
    ["graphic","sprite-poster.jpg","Sprite Campaign","Sprite Campaign"],
    ["graphic","food-advertisement.jpg","Food Advertisement","Food Advertisement"],
    ["graphic","shoes.jpg","Shoes Product Creative","Shoes Product Creative"],
    ["graphic","boat-headphone.jpg","Boat Headphone Advertisement","Boat Headphone Advertisement"],
    ["3d","skincare-product-view-01.jpg","Skincare Product 3D Model View 01","Skincare Product — View 01"],
    ["3d","skincare-product-view-02.jpg","Skincare Product 3D Model View 02","Skincare Product — View 02"],
    ["3d","interior-01.jpg","Modern Interior 3D Render View 01","Modern Interior — Render 01"],
    ["3d","interior-02.jpg","Modern Interior 3D Render View 02","Modern Interior — Render 02"],
    ["3d","theatre-interior-view-01.jpg","Theatre Interior 3D Model View 01","Theatre Interior — View 01"],
    ["3d","theatre-interior-view-02.jpg","Theatre Interior 3D Model View 02","Theatre Interior — View 02"],
    ["3d","windmill-model-view-01.jpg","Windmill 3D Model View 01","Windmill Model — View 01"],
    ["3d","windmill-model-view-02.jpg","Windmill 3D Model View 02","Windmill Model — View 02"],
    ["3d","wooden-house-view-01.jpg","Wooden House 3D Model View 01","Wooden House — View 01"],
    ["3d","wooden-house-view-02.jpg","Wooden House 3D Model View 02","Wooden House — View 02"]
  ];

  var grid = document.getElementById("grid");
  projects.forEach(function (p, i) {
    var el = document.createElement("article");
    el.className = "project rv";
    el.dataset.category = p[0];
    el.style.setProperty("--i", i % 3);
    el.innerHTML = '<img src="assets/' + p[1] + '" alt="' + p[2] + '" loading="lazy">' +
      '<div class="info"><small>' + (p[0] === "3d" ? "3D Art" : "Graphic Design") + '</small><h3>' + p[3] + '</h3></div>';
    grid.appendChild(el);
  });

  /* MOBILE MENU */
  var menuBtn = document.querySelector(".menu-btn");
  var navLinks = document.querySelector(".nav-links");
  menuBtn.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* SCROLL PROGRESS */
  var bar = document.querySelector(".progress");
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
  }, { passive: true });

  /* REVEAL + COUNTERS */
  function count(el) {
    var end = +el.dataset.count, t0 = null;
    (function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll("[data-count]").forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  /* FILTER */
  var buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.dataset.filter;
      document.querySelectorAll(".project").forEach(function (c) {
        c.classList.toggle("hide", f !== "all" && c.dataset.category !== f);
      });
    });
  });

  /* LIGHTBOX */
  var lb = document.getElementById("lb");
  var lbImg = lb.querySelector("img");
  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".project");
    if (!card) return;
    var img = card.querySelector("img");
    lbImg.src = img.src; lbImg.alt = img.alt;
    lb.classList.add("open");
  });
  lb.addEventListener("click", function () { lb.classList.remove("open"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lb.classList.remove("open");
  });
});
