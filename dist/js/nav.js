export function nav() {
    const navList = document.querySelector(`.navbar-links`);
    const breakPoint = 768;
    function checkWindow() {
        if (window.innerWidth <= breakPoint) {
            navList?.classList.add(`disable`);
        }
        else {
            navList?.classList.remove(`disable`);
        }
    }
    checkWindow();
    window?.addEventListener(`resize`, checkWindow);
}
export function menuBtn() {
    const menuBar = document.querySelector(`.burger-menu`);
    function display() {
        const navList = document.querySelector(`.navbar-links`);
        navList?.classList.toggle(`disable`);
    }
    console.log(menuBar);
    menuBar?.addEventListener(`click`, display);
}
