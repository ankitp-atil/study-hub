/* StudyHub — page extras: scroll reveal, footer year, contact form */
(function(){
"use strict";

/* Scroll reveal */
var revealEls = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, {threshold: 0.08});
  revealEls.forEach(function(el){ io.observe(el); });
} else {
  revealEls.forEach(function(el){ el.classList.add("in"); });
}

/* Footer year */
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Contact form (demo handler — connect a real inbox/Formspree endpoint to receive messages) */
var form = document.getElementById("contactForm");
if (form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var status = document.getElementById("contactStatus");
    var name = document.getElementById("cName").value.trim();
    var email = document.getElementById("cEmail").value.trim();
    var msg = document.getElementById("cMsg").value.trim();
    if (!name || !email || !msg){
      status.textContent = "Please fill your name, email and message.";
      return;
    }
    if (email.indexOf("@") < 1){
      status.textContent = "Please enter a valid email address.";
      return;
    }
    status.textContent = "Thank you, " + name + "! Your message is noted. (Demo form — connect your email to go live.)";
    form.reset();
  });
}
})();
