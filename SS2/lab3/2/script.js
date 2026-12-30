const numPaths = [
    "images/0.png",
    "images/1.png",
    "images/2.png",
    "images/3.png",
    "images/4.png",
    "images/5.png",
    "images/6.png",
    "images/7.png",
    "images/8.png",
    "images/9.png"
];

function randomNum() {
    let numDisplay = document.getElementById("numDisplay");
    let result = "";
    for (let i = 0; i < 6; i++) {
        let randomIndex = Math.floor(Math.random() * numPaths.length);
        result += `<img class="num" alt="numImages" src="${numPaths[randomIndex]}">`;
    }

    numDisplay.innerHTML = result;
}
