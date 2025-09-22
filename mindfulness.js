document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

let timer = 15 * 60; 
let isRunning = false;
let timerInterval;
let breathingInterval;

function getSessions() {
    const saved = localStorage.getItem('sessions');
    return saved ? parseInt(saved) : 0;
}

function saveSessions(count) {
    localStorage.setItem('sessions', count.toString());
}

function showTime() {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    const display = minutes.toString().padStart(2, '0') + ':' + seconds.toString().padStart(2, '0');
    
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        timerElement.textContent = display;
    }
}

function startBreathing() {
    const circle = document.querySelector('.circle');
    if (!circle) return;
    
    let big = false;
    
    breathingInterval = setInterval(function() {
        if (big) {
            circle.style.transform = 'scale(1.5)';
            circle.style.background = '#4CAF50';
        } else {
            circle.style.transform = 'scale(1)';
            circle.style.background = '#lightgreen';
        }
        big = !big;
    }, 3000); 
}

function stopBreathing() {
    if (breathingInterval) {
        clearInterval(breathingInterval);
    }
    const circle = document.querySelector('.circle');
    if (circle) {
        circle.style.transform = 'scale(1)';
        circle.style.background = '#lightgreen';
    }
}

function startTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
        stopBreathing();
        document.querySelector('.start-btn').textContent = 'START';
        return;
    }
    
    isRunning = true;
    document.querySelector('.start-btn').textContent = 'PAUSE';
    startBreathing();
    
    timerInterval = setInterval(function() {
        timer--;
        showTime();
        
        if (timer <= 0) {
            finishSession();
        }
    }, 1000);
}

function resetTimer() {
    isRunning = false;
    timer = 15 * 60;
    
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    stopBreathing();
    showTime();
    document.querySelector('.start-btn').textContent = 'START';
}

function finishSession() {
    isRunning = false;
    
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    stopBreathing();
    
    const currentSessions = getSessions();
    const newSessions = currentSessions + 1;
    saveSessions(newSessions);
    
    document.getElementById('sessions').textContent = 'Sessions Completed: ' + newSessions;
    
 
    timer = 15 * 60;
    showTime();
    document.querySelector('.start-btn').textContent = 'START';
    
    alert('Session completed! Well done!');
}

function updateSessionDisplay() {
    const sessions = getSessions();
    document.getElementById('sessions').textContent = 'Sessions Completed: ' + sessions;
}

const buttons = document.querySelectorAll(".sound-btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const soundId = button.getAttribute("data-sound");
    const audio = document.getElementById(soundId);

    // pause if playing
    if (!audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      button.style.background = "";

      if (soundId === "rain") button.textContent = "🌧️ Rain";
      if (soundId === "ocean") button.textContent = "🌊 Ocean";
      if (soundId === "forest") button.textContent = "🌲 Forest";
      if (soundId === "wind") button.textContent = "💨 Wind";

    } else {
      // stop other sounds first
      document.querySelectorAll("audio").forEach(a => {
        a.pause();
        a.currentTime = 0;
      });

      buttons.forEach(btn => {
        btn.style.background = "";
        if (btn.dataset.sound === "rain") btn.textContent = "🌧️ Rain";
        if (btn.dataset.sound === "ocean") btn.textContent = "🌊 Ocean";
        if (btn.dataset.sound === "forest") btn.textContent = "🌲 Forest";
        if (btn.dataset.sound === "wind") btn.textContent = "💨 Wind";
      });

      audio.play();
      button.style.background = "lightgreen"; //to highlight active button
      button.textContent = "⏸️ Pause " + soundId.charAt(0).toUpperCase() + soundId.slice(1);
    }
  });
});


document.addEventListener('DOMContentLoaded', function() {

    showTime();
    
    updateSessionDisplay();
    
    const circle = document.querySelector('.circle');
    if (circle) {
        circle.style.width = '120px';
        circle.style.height = '120px';
        circle.style.background = '#lightgreen';
        circle.style.borderRadius = '50%';
        circle.style.margin = '20px auto';
        circle.style.transition = 'all 2s ease';
    }
    
    const startBtn = document.querySelector('.start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', startTimer);
    }
    
    const resetBtn = document.querySelector('.reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetTimer);
    }
    
    const soundButtons = document.querySelectorAll('.sound-btn');
    soundButtons.forEach(function(button) {
        
        button.addEventListener('click', function() {
            const soundName = this.getAttribute('data-sound');
            toggleSound(this, soundName);
        });
    });
    
   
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
});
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


