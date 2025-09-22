document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

const feedbackForm = document.getElementById('feedback');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name && email && message) {
        alert('Thank you for your feedback!');
        feedbackForm.reset();
    } else {
        alert('Please fill in all fields.');
    }
});
}

document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const faqItem = button.parentElement;
    faqItem.classList.toggle("active");
  });
});

const feedback = document.getElementById('feedback');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("Cemail").value.trim(); // ✅ fixed
        const message = document.getElementById("message").value.trim();

        if (name && email && message) {
            alert('Thank you for your feedback!');
            feedbackForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

function subscribe(){
    const email = document.getElementById("email").value;

    if(email){
        localStorage.setItem("newsletterEmail",email);
        alert("Thank you for subscribing!");
        //to clear email
        document.getElementById("email").value="";
    } else{
        alert("not valid");
    }
}