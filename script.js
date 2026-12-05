const hpButton = document.getElementById("hpButton");
const hpSection = document.getElementById("hp");

hpButton.addEventListener("click", function(event) {
    event.preventDefault();

    hpSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
const aboutButton = document.getElementById("aboutButton");
const aboutSection = document.getElementById("About-me");

aboutButton.addEventListener("click", function(event) {
    event.preventDefault();

    aboutSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
const educButton = document.getElementById("educButton");
const educSection = document.getElementById("My-Education");

educButton.addEventListener("click", function(event) {
    event.preventDefault();

    educSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
const STButton = document.getElementById("STButton");
const STSection = document.getElementById("ST");

STButton.addEventListener("click", function(event) {
    event.preventDefault();

    STSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});