window.addEventListener("DOMContentLoaded", () => {
    const music = document.getElementById("menuMusic");

    // încercăm să pornim muzica
    const playMusic = () => {
        music.volume = 0.4; // volum decent
        music.play().catch(() => {});
    };

    // dacă userul a interacționat deja în intro, asta va merge instant
    playMusic();

    // fallback: dacă browserul blochează, pornim la primul click
    document.addEventListener("click", playMusic, { once: true });
});
