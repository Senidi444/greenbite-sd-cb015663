document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

const workouts = {
    full: ["5 sets Jumping Jacks", "2 sets Burpees", "4 sets Push-ups", "4 sets Squats", "1min Plank"],
    upper: ["2 sets Push-ups", "4 sets Bicep Curls", "3 sets Shoulder Press", "2 sets Tricep Dips", "2 sets Pull-ups"],
    lower: ["3 sets Squats", "5 sets Lunges", "3 sets Calf Raises", "3 sets Glute Bridges", "3 sets Wall Sit"],
    core: ["1 min Plank", "3 sets Russian Twists", " 4 sets Bicycle Crunches", "4 sets Leg Raises", "2 sets Mountain Climbers"]
};

document.getElementById("generation").addEventListener("click", function(){
    let bodypart = document.getElementById("bodypart").value;
    let selected = workouts[bodypart];

    if(!selected){
        alert("Select a body part");
        return;
    }

    let plan = [];
    for (let i = 0; i < 3; i++) {
        let random = selected[Math.floor(Math.random() * selected.length)];
        plan.push(random);
    }

    let planList = document.getElementById("plan");
    planList.innerHTML = "";
    plan.forEach(ex => {
        let li = document.createElement("li");
        li.textContent = ex;
        planList.appendChild(li);
    });
});

// Timer
let time;
let timeLeft = 45;
let running = false;

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("time").textContent = minutes + ":" + seconds;
}

document.getElementById("startbtn").addEventListener("click", function (){
    if (!running){
        running = true;
        timer = setInterval(function () {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timer);
                document.getElementById("current").textContent = "Done!";
                running = false;
            }
        }, 1000);
    }
});

document.getElementById("pausebtn").addEventListener("click", function (){
    clearInterval(timer);
    running = false;
});

document.getElementById("restartbtn").addEventListener("click", function(){
    clearInterval(timer);
    timeLeft = 45;
    updateDisplay();
    document.getElementById("current").textContent = "Ready?";
    running = false;
});

updateDisplay();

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


