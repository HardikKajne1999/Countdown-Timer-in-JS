let timer = document.querySelector('#timer');
let time = 15; // 15 seconds

let interval = setInterval(function(){
    let minutes = Math.floor(time/60);
    let seconds = time%60;
    if(minutes<10){
        minutes = '0' + minutes;
    }
    if(seconds<10){
        seconds = '0' + seconds;
    }
    timer.textContent = `${minutes} : ${seconds}`;
    time--;

    if(seconds == 0 && minutes == 0){
        clearInterval(interval);
        timer.textContent = "Time's up!!!💯";
        timer.style.color = 'green';
    }
},1000);