const time = document.getElementById(`time`);
const num1 = document.getElementById(`num1`);
const num2 = document.getElementById(`num2`);
const num3 = document.getElementById(`num3`);

function formatTime(number) {
    if (number < 10) {
        return `0` + number;
    }
    return number;
}

function updateClock() {{
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    num1.textContent = formatTime(hours);
    num2.textContent = formatTime(minutes);
    num3.textContent = formatTime(seconds);
}}

updateClock();
setInterval(updateClock, 1000);