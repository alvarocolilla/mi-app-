
let attempts = 0;
let isShowingBazinga = false;
let isGoldenFreddy = false;


const attemptsElement = document.getElementById("attempts");
const fly = document.getElementById("fly");
const bazingaOverlay = document.getElementById("bazinga-overlay");

const gameArea = document.getElementById("game-area");

const goldenFreddy = document.getElementById("golden-freddy");


function moverMosca() {
// Límites de la pantalla en los que puede aparecer la mosca
let maxX = gameArea.clientWidth - fly.offsetWidth;
let maxY = gameArea.clientHeight - fly.offsetHeight;


    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    fly.style.left = x + "px";
    fly.style.top = y + "px";

}

moverMosca()



// Detectar clics sobre la mosca
fly.addEventListener("click", () => {

    if (isShowingBazinga || isGoldenFreddy) return;

    isShowingBazinga = true;

    
    // Incrementar el contador
    attempts++;
    attemptsElement.textContent = attempts;

    // Comprobar si aparece Golden Freddy
    if (Math.random() < 1 / 40) {
        goldenFreddy.classList.add("show");
        isGoldenFreddy = true;
        return;
    }

    // Mostrar a Sheldon
    bazingaOverlay.classList.add("show");

    // Esperar un segundo antes de ocultarlo
    setTimeout(() => {


        bazingaOverlay.classList.remove("show");

        //Recolocar la mosca
        moverMosca()


        // Esperar a que termine la transición de desaparición
        setTimeout(() => {
            isShowingBazinga = false;
        }, 300);

    }, 1000);

});

