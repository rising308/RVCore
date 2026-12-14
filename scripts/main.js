//FOOTER YEAR
function footerYear() {
    if (!document.getElementById("year"))
        return;

    document.getElementById("year").innerHTML = new Date().getFullYear();
}

// LOAD NAVBAR
function loadNavbar() {
    fetch('../utility/navbar.html').then(response => response.text()).then(html => {
        if (!document.getElementById('navbar-container'))
            return;

        document.getElementById('navbar-container').innerHTML = html;

        themeImgTag = document.getElementById('theme-icon');
        currentThemeIndicator = document.getElementById("current-theme");
        setThemeIcon();

        activeButtonHandler();
    });
}

function activeButtonHandler() {
    const path = location.href.split("/").slice(-1).toString().split("#")[0].split("?")[0];
    const pathNameOnly = path.split(".")[0];

    const pageButton = document.getElementsByClassName(pathNameOnly + "Button")[0];

    if (!pageButton) {
        return;
    }

    pageButton.classList.add("active");
}

function verticalNavbar() {
    const hamburger = document.getElementById("hamburger");
    hamburger.classList.toggle("active");

    document.getElementById("navbar-container").classList.toggle("vertical");

    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("vertical");

    const logo = document.querySelector(".logo-image");
    logo.classList.toggle("vertical");

    window.addEventListener("resize", function () {
        if (window.innerWidth > 600) {
            document.querySelector(".navbar")?.classList.remove("vertical");
            document.querySelector(".logo-image")?.classList.remove("vertical");
            document.getElementById("hamburger").classList.remove("active");
        }
    })
}

//LIGHT MODE
const htmlTag = document.documentElement;
const bodyTag = document.body;

const isLightMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)');

function detectLightMode() {
    if (getCookieState("themeMode") === "manual") {
        toggleLightClass();
        return;
    }

    if (isLightMode && isLightMode.matches) {
        setCookie("theme", "light");
        toggleLightClass();
    } else {
        setCookie("theme", "dark");
        toggleLightClass();
    }
}

function setThemeIcon() {
    if (getCookieState("themeMode") === "manual") {
        themeModeIndex = themeMode.indexOf(getCookieState("theme"));
        switch (getCookieState("theme")) {
            case "light":
                themeImgTag.src = "../media/icon/light.svg";
                currentThemeIndicator.innerHTML = "LIGHT";
                break;
            case "dark":
                themeImgTag.src = "../media/icon/dark.svg";
                currentThemeIndicator.innerHTML = "DARK";
                break;
        }
    } else {
        themeImgTag.src = "../media/icon/auto.svg";
        currentThemeIndicator.innerHTML = "AUTO";
    }
}

function toggleLightClass() {
    switch (getCookieState("theme")) {
        case "light":
            htmlTag.classList.add("light-mode");
            bodyTag.classList.add("light-mode");
            break;
        case "dark":
            htmlTag.classList.remove("light-mode");
            bodyTag.classList.remove("light-mode");
            break;
    }
}

const themeMode = ['auto', 'dark', 'light']
let themeModeIndex = 0;

function toggleThemeMode() {
    themeModeIndex = (themeModeIndex + 1) % 3;

    switch (themeMode[themeModeIndex]) {
        case "auto":
            clearCookie("theme");
            clearCookie("themeMode");
            setThemeIcon();
            detectLightMode();
            break;
        case "light":
            setCookie("theme", "light");
            setCookie("themeMode", "manual");
            setThemeIcon();
            toggleLightClass();
            break;
        case "dark":
            setCookie("theme", "dark");
            setCookie("themeMode", "manual");
            setThemeIcon();
            toggleLightClass();
            break;
    }
}

function setCookie(name, value) {
    document.cookie = `${name}=${value}; expires=Thu, 18 Dec 2042 12:00:00 UTC; path=/`;
}

function clearCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

function getCookieState(name) {
    const cookies = document.cookie.split(';');

    for (let cookie of cookies) {
        const trimmedCookie = cookie.trim();
        if (trimmedCookie.startsWith(`${name}=`)) {
            return trimmedCookie.split('=')[1];
        }
    }
}

footerYear();
loadNavbar();
detectLightMode();
isLightMode.addEventListener('change', detectLightMode);
let themeImgTag;
let currentThemeIndicator;