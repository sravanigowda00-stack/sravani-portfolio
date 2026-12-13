// Welcome Message

console.log("Welcome to Peddi Sravani's Portfolio!");

// Navigation Active Link

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// Button Click Message

const exploreButton = document.querySelector(".home-content .btn");

exploreButton.addEventListener("click", function() {
    console.log("Exploring Sravani's Portfolio");
});