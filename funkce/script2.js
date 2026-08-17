const dvd = document.getElementById("dvd");

let x = 0;
let y = 0;

let dx = 3;
let dy = 3;

let uhel = 0;

function pohyb() {
    x += dx;
    y += dy;
    uhel += 2;

    if (x + dvd.offsetWidth >= window.innerWidth || x <= 0) {
        dx = -dx;
        zmenBarvu();
    }

    if (y + dvd.offsetHeight >= window.innerHeight || y <= 0) {
        dy = -dy;
        zmenBarvu();
    }

    dvd.style.left = x + "px";
    dvd.style.top = y + "px";
    dvd.style.transform = `rotate(${uhel}deg)`;
}

function zmenBarvu() {
    let nahodnaBarva = Math.floor(Math.random() * 360);
    dvd.style.filter = `hue-rotate(${nahodnaBarva}deg)`;
}

setInterval(pohyb, 10);