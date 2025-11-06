// function code
function timer(){
const element = document.getElementById('timer');
const date = new Date();
const indianTime = date.toLocaleTimeString();
element.textContent=indianTime;
}

setInterval(timer,1000)