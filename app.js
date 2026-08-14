function clock() {
    let date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds} ${ampm}`;
}

clock();

setInterval(clock, 1000);

function countdown() {
    let now = new Date();

    let target = new Date();
    target.setHours(20, 0, 0, 0);

    let difference = target - now;

    if (difference < 0) {
        document.getElementById("countdown").textContent =
            "ლექცია";
        return;
    }

    let days = Math.floor(difference / (1000 * 60 * 60 * 24));
    let hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    let minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    document.getElementById("countdown").textContent =
        `${days} დღე ${hours} საათი ${minutes} წუთი`;
}

countdown();

setInterval(countdown, 1000);