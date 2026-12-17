const homePage = document.getElementById("homePage");
const aboutPage = document.getElementById("aboutPage");
const projectsPage = document.getElementById("projectsPage");

const leftPanel = document.querySelector(".opening-left");
const rightPanel = document.querySelector(".opening-right");

const aboutLink = document.getElementById("aboutLink");
const projectsLink = document.getElementById("projectsLink");

const homeButton = document.getElementById("homeButton");
const projectsHomeButton = document.getElementById("projectsHomeButton");

const skillsPage = document.getElementById("skillsPage");
const skillsLink = document.getElementById("skillsLink");
const skillsHomeButton = document.getElementById("skillsHomeButton");

const contactPage = document.getElementById("contactPage");
const contactLink = document.getElementById("contactLink");
const contactHomeButton = document.getElementById("contactHomeButton");
let isAnimating = false;

function openPage(page) {

    if (isAnimating) return;
    isAnimating = true;

    page.style.display = "block";
    page.style.opacity = "1";

    homePage.style.visibility = "hidden";

    leftPanel.style.display = "block";
    rightPanel.style.display = "block";

    leftPanel.style.animation = "none";
    rightPanel.style.animation = "none";

    void leftPanel.offsetWidth;

    leftPanel.style.animation = "openLeft 1.2s ease-in-out forwards";
    rightPanel.style.animation = "openRight 1.2s ease-in-out forwards";

    setTimeout(() => {
        leftPanel.style.display = "none";
        rightPanel.style.display = "none";
        isAnimating = false;
    }, 1200);
}

function goHome(page) {

    if (isAnimating) return;
    isAnimating = true;

    homePage.style.visibility = "visible";

    leftPanel.style.display = "block";
    rightPanel.style.display = "block";

    leftPanel.style.animation = "none";
    rightPanel.style.animation = "none";

    void leftPanel.offsetWidth;

    leftPanel.style.animation = "closeLeft 1.2s ease-in-out forwards";
    rightPanel.style.animation = "closeRight 1.2s ease-in-out forwards";

    setTimeout(() => {
        page.style.display = "none";

        leftPanel.style.display = "none";
        rightPanel.style.display = "none";

        isAnimating = false;
    }, 1200);
}

aboutLink.addEventListener("click", function(e) {
    e.preventDefault();
    openPage(aboutPage);
});

projectsLink.addEventListener("click", function(e) {
    e.preventDefault();
    openPage(projectsPage);
});

homeButton.addEventListener("click", function() {
    goHome(aboutPage);
});

projectsHomeButton.addEventListener("click", function() {
    goHome(projectsPage);
});
skillsLink.addEventListener("click", function(e) {
    e.preventDefault();
    openPage(skillsPage);
});

skillsHomeButton.addEventListener("click", function() {
    goHome(skillsPage);
});
contactLink.addEventListener("click", function(e) {
    e.preventDefault();
    openPage(contactPage);
});

contactHomeButton.addEventListener("click", function() {
    goHome(contactPage);
});