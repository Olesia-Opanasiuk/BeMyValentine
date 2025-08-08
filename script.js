const buttonYes = document.querySelector('.yes');
const buttonNo = document.querySelector('.no');

let buttonYesFontSize = 2;
let buttonNoFontSize = 2;

buttonNo.addEventListener('click', function () {
    doYesMore();
});

buttonYes.addEventListener('click', function () {
    buttonYesPushed();
});

function doYesMore() {
    buttonYesFontSize += .45;
    buttonYes.style.fontSize = buttonYesFontSize + 'em';
    buttonNoFontSize -= .3;
    buttonNo.style.fontSize = buttonNoFontSize + 'em';

    let computedFontSize = window.getComputedStyle(buttonNo).fontSize;
    if (parseInt(computedFontSize) < 26) {
        buttonNo.style.display = 'none';
    }
}

function buttonYesPushed() {
    location.href = './page2.html';
}