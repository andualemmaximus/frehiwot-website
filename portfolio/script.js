const menu = document.querySelector("#menu");
const nav = document.querySelector(".links");
const links = document.querySelectorAll(".links a");

menu.onclick = () => {
    nav.classList.toggle("active");


    if (menu.classList.contains("fa-list")) {
        menu.classList.remove("fa-list");
        menu.classList.add("fa-xmark");
    } else {
        menu.classList.remove("fa-xmark");
        menu.classList.add("fa-list");
    }
};


links.forEach(link => {
    link.onclick = () => {
        nav.classList.remove("active");
        menu.classList.remove("fa-xmark");
        menu.classList.add("fa-list");
    };
});
