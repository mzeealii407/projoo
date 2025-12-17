function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}

function enroll(course){
  alert(
    course +
    " enrollment selected.\n\n" +
    "This button connects directly to WooCommerce, Stripe, or booking plugins in WordPress."
  );
}

document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! Your message has been sent successfully.");
  this.reset();
});
