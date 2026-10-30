
const apple = document.querySelector(".apple");
const drawBtn = document.getElementById("drawBtn");

drawBtn.addEventListener("click", function () {

    apple.style.animation = "none";

    // Restart animation
    void apple.offsetWidth;

    apple.style.animation = "appleBounce 0.6s ease";

});
