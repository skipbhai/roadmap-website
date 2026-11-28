// Builds the page from config.js. You normally never need to edit this file.
(function () {
  var C = window.SITE_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/></svg>';

  document.title = C.brandName;
  [["headerLogo"], ["footerLogo"]].forEach(function (a) { var l = $(a[0]); l.src = C.logo; l.alt = C.brandName; });
  $("tagline").textContent = C.tagline;
  $("heroTitle").textContent = C.hero.headline;
  $("heroText").textContent = C.hero.description;
  $("btnCourses").textContent = C.hero.coursesButton;
  $("btnBooks").textContent = C.hero.publicationsButton;
  $("coursesTitle").textContent = C.coursesSection.title;
  $("coursesSub").textContent = C.coursesSection.subtitle;
  $("booksTitle").textContent = C.publicationsSection.title;
  $("booksSub").textContent = C.publicationsSection.subtitle;
  $("communityTitle").textContent = C.community.title;
  $("communityText").textContent = C.community.text;
  var cb = $("communityBtn"); cb.textContent = C.community.buttonText; cb.href = C.facebook;
  $("aboutText").textContent = C.aboutUs;
  $("copyright").textContent = C.copyright;

  function mkImg(src, alt, label, cls, lazy) {
    var box = document.createElement("div"); box.className = "media " + cls;
    var img = new Image(); img.alt = alt; img.decoding = "async";
    if (lazy) img.loading = "lazy";
    img.onerror = function () {
      img.remove();
      var ph = document.createElement("div"); ph.className = "ph";
      ph.innerHTML = ICON; var s = document.createElement("span"); s.textContent = label; ph.appendChild(s);
      box.appendChild(ph);
    };
    if (cls === "media-book") {
      var bl = document.createElement("div"); bl.className = "blur";
      bl.style.backgroundImage = 'url("' + src + '")'; box.appendChild(bl);
      img.onerror = function () { bl.remove(); img.remove(); var ph = document.createElement("div"); ph.className = "ph"; ph.innerHTML = ICON; var s = document.createElement("span"); s.textContent = label; ph.appendChild(s); box.appendChild(ph); };
    }
    img.src = src; box.appendChild(img); return box;
  }
  function card(item, kind, btnText, i) {
    var el = document.createElement("article"); el.className = "card";
    el.appendChild(mkImg(item.image, item.name, item.name, kind === "course" ? "media-course" : "media-book", i > 0));
    var b = document.createElement("div"); b.className = "body";
    var h = document.createElement("h3"); h.textContent = item.name;
    var p = document.createElement("p"); p.textContent = item.description;
    var a = document.createElement("a"); a.className = "btn btn-primary"; a.textContent = btnText;
    a.href = item.link; a.target = "_blank"; a.rel = "noopener";
    b.append(h, p, a); el.appendChild(b); return el;
  }
  C.courses.forEach(function (c, i) { $("courseGrid").appendChild(card(c, "course", C.coursesSection.buttonText, 1)); });
  C.books.forEach(function (c) { $("bookGrid").appendChild(card(c, "book", C.publicationsSection.buttonText, 1)); });

  function li(parent, text, href, ext) {
    var l = document.createElement("li"), a = document.createElement("a");
    a.textContent = text; a.href = href; if (ext) { a.target = "_blank"; a.rel = "noopener"; }
    l.appendChild(a); parent.appendChild(l);
  }
  var cl = $("contactList");
  li(cl, C.email, "mailto:" + C.email);
  li(cl, C.phone, "tel:" + C.phone.replace(/[^+\d]/g, ""));
  li(cl, "Facebook", C.facebook, true);
  C.footerLinks.forEach(function (f) { li($("footerLinks"), f.text, f.url, /^https?:/.test(f.url)); });
})();
