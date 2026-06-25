window.addEventListener("scroll", function () {

    let navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

const links = document.querySelectorAll("nav ul li a");

const colors = [
    "#ff4757",
    "#1e90ff",
    "#2ed573",
    "#ffa502",
    "#8e44ad"
];

links.forEach((link, index) => {

    link.addEventListener("click", function () {

        links.forEach(item => {
            item.style.color = "white";
            item.style.fontWeight = "normal";
        });

        this.style.color = colors[index];
        this.style.fontWeight = "bold";

    });

});