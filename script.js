function showSurprise(){
    document.getElementById("surprise").style.display="block";
}

var birthday = new Date("Aug 25, 2026 00:00:00").getTime();

var x = setInterval(function() {

var now = new Date().getTime();

var distance = birthday - now;

var days = Math.floor(distance / (1000 * 60 * 60 * 24));

document.getElementById("countdown").innerHTML =
days + " days remaining!";

}, 1000);

function openLetter(type){

let title="";
let text="";

if(type==="smile"){

title="A Little Smile For You 😊";

text="Whenever life feels a little heavy, remember that your smile has the power to brighten an entire room. You bring happiness to so many people just by being yourself.";

}

else if(type==="tired"){

title="When You Feel Tired 😴";

text="You do so much for everyone around you. It's okay to pause, breathe, and rest. You deserve peace, care, and moments just for yourself.";

}

else if(type==="motivation"){

title="A Little Motivation 💪";

text="You are stronger than you realize. Every challenge you face only proves how capable and brave you truly are. Keep going — amazing things are waiting for you.";

}

document.getElementById("letterTitle").innerText=title;
document.getElementById("letterText").innerText=text;

document.getElementById("letterPopup").style.display="block";

}

function closeLetter(){
document.getElementById("letterPopup").style.display="none";
}