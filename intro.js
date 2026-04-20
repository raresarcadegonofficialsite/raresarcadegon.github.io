document.body.focus();

const coinSound = document.getElementById("coinSound");

function goToHub() {
    // play coin sound
    coinSound.currentTime = 0;
    coinSound.play();

    // fade out lent (5 secunde)
    document.body.style.transition = "opacity 5s";
    document.body.style.opacity = "0";

    // redirect după 5 secunde
    setTimeout(() => {
        window.location.href = "index.html";
    }, 5000);
}

document.addEventListener("keydown", goToHub);
document.addEventListener("click", goToHub);
