//HOME//
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

const slogan = [
    "Your journey to wellness starts here",
    "Eat Clean, Live Green",
    "Your Health, Your Wealth",
    "Small Steps, Big Results",
    "Balance is the key to a healthy life",
];
let sloganIndex = 0;
function changeSlogan(){
    const sloganElement = document.querySelector(".slogan");
    sloganElement.textContent = slogan[sloganIndex];
    sloganIndex = (sloganIndex + 1)% slogan.length; 
}
setInterval(changeSlogan, 3000);
changeSlogan();


const healthTips = [
    "~ Start your day with a glass of water to kickstart your metabolism! ~",
    "~ Take a 5-minute walk break every hour to boost your energy. ~",
    "~ Add colorful vegetables to every meal for maximum nutrition. ~",
    "~ Practice deep breathing for 2 minutes to reduce stress. ~",
    "~ Get 7-8 hours of quality sleep for better health. ~",
    "~ Choose stairs over elevators whenever possible. ~",
    "~ Eat mindfully - chew slowly and savor your food. ~",
];
function showDailyTip() {
    const today = new Date().getDate(); 
    const tip = healthTips[today % healthTips.length];
    document.querySelector("#healthtip p").textContent = tip;
}

showDailyTip();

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







