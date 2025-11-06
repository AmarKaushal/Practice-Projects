// Olympic CountDowfunction olympic2028(){
function olympic2028(){
const date1 = new Date();
const date2 = new Date("2028-07-14")
const date = date2-date1;
const day = Math.floor(date/(1000*60*60*24))
const hour = Math.floor((date/(1000*60*60))%24)
const minute = Math.floor((date/(1000*60))%60)
const second = Math.floor((date/1000)%60)
const element = document.getElementById('days')
element.textContent=`${day}`
const element2 = document.getElementById('hours')
element2.textContent=`${hour}`
const element3 = document.getElementById('minutes')
element3.textContent=`${minute}`
const element4 = document.getElementById('seconds')
element4.textContent=`${second}`
}

setInterval(olympic2028,1000)