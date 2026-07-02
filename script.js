const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }else{
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

});

// Smooth button animation

const exploreBtn = document.querySelector(".hero button");

exploreBtn.addEventListener("click", () => {
    document.getElementById("fruits").scrollIntoView({
        behavior: "smooth"
    });
});

// Card hover animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });

});