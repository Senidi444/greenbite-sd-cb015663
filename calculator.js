document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

console.log("Calculator JS loaded");

function calculate() {
    const age = Number(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height")?.value || 170); // optional height
    const activity = Number(document.getElementById("activity").value);

    
    let bmr;
    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const tdee = bmr * activity;

    const carbs = (tdee * 0.5 / 4).toFixed(1); // grams
    const protein = (tdee * 0.2 / 4).toFixed(1);
    const fat = (tdee * 0.3 / 9).toFixed(1);

    document.getElementById("bmr").textContent = Math.round(bmr);
    document.getElementById("tdee").textContent = Math.round(tdee);
    document.getElementById("carbs").textContent = carbs;
    document.getElementById("protein").textContent = protein;
    document.getElementById("fat").textContent = fat;

    document.getElementById("carbsBar").style.width = Math.min(carbs / 300 * 100, 100) + "%";
    document.getElementById("proteinBar").style.width = Math.min(protein / 150 * 100, 100) + "%";
    document.getElementById("fatBar").style.width = Math.min(fat / 70 * 100, 100) + "%";
}

const form = document.getElementById('Newsletter-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            if (email) {
                alert('Thank you for subscribing!');
                document.getElementById('email').value = '';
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

