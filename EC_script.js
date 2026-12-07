"use sritct"

setInterval(timeClock, 1000);

function timeClock() {
let date = new Date();
document.getElementById("clock").innerHTML =  date.toLocaleTimeString();
}


